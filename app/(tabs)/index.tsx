import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useAuth } from "@/hooks/use-auth";
import { getLists } from "@/services/lists/getLists";
import { getAllTasks } from "@/services/tasks/getAllTasks";
import { getProfile } from "@/services/user/getProfile";
import { List, Task } from "@/services/types";
import { AppHeader, Button, EmptyState, ListCard } from "@/components/kit";
import { colors, pickAccent, spacing, type } from "@/theme/tokens";

function isToday(iso: string | null): boolean {
  if (!iso) return false;
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

function priorityLabel(p: Task["priority"]): string {
  return p === "HIGH" ? "Alta" : p === "MEDIUM" ? "Media" : "Baja";
}

function CardSeparator() {
  return <View style={styles.cardGap} />;
}

export default function DashboardScreen() {
  const { user } = useAuth();
  const router = useRouter();

  const [lists, setLists] = useState<List[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [name, setName] = useState<string | null>(user?.displayName ?? null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const first = useRef(true);

  const load = useCallback(async () => {
    const [listsData, tasksData] = await Promise.all([getLists(), getAllTasks()]);
    setLists(listsData);
    setTasks(tasksData);
  }, []);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        if (first.current) setLoading(true);
        try {
          await load();
          if (active) setError(null);
        } catch (e) {
          if (active) setError((e as Error).message);
        } finally {
          if (active) {
            setLoading(false);
            first.current = false;
          }
        }
      })();
      return () => {
        active = false;
      };
    }, [load]),
  );

  useEffect(() => {
    getProfile()
      .then((p) => setName(p.fullName))
      .catch(() => {});
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setRefreshing(false);
    }
  }, [load]);

  const statsFor = useCallback(
    (listId: string) => {
      const ofList = tasks.filter((t) => t.listUuid === listId);
      const total = ofList.length;
      const done = ofList.filter((t) => t.completed).length;
      const pct = total === 0 ? 0 : Math.round((done / total) * 100);
      return { total, done, pct };
    },
    [tasks],
  );

  const openList = useCallback((id: string) => router.push(`/list/${id}`), [router]);
  const openTask = useCallback((uuid: string) => router.push(`/task/${uuid}`), [router]);
  const openCreate = useCallback(() => router.push("/list/new"), [router]);

  const keyExtractor = useCallback((item: List) => item.id, []);

  const renderItem = useCallback(
    ({ item, index }: { item: List; index: number }) => {
      const s = statsFor(item.id);
      return (
        <Animated.View entering={FadeInDown.delay(index * 60).springify().damping(16)}>
          <ListCard
            title={item.title}
            subtitle={item.description}
            accent={pickAccent(item.id)}
            progress={s.pct}
            meta={`${s.done}/${s.total} tareas completadas`}
            onPress={() => openList(item.id)}
          />
        </Animated.View>
      );
    },
    [statsFor, openList],
  );

  const displayName = name ?? user?.email ?? "";
  const firstName = displayName.split(/\s+/)[0] || "Hola";
  const dueToday = tasks.filter((t) => !t.completed && isToday(t.dueDate));

  const Header = (
    <View style={styles.headerBlock}>
      <Text style={type.h1}>Hola, {firstName}</Text>
      <Text style={[type.bodyLg, styles.subtitle]}>
        Enfócate en lo que importa hoy.
      </Text>

      {dueToday.length > 0 && (
        <View style={styles.dueBlock}>
          <Text style={[type.eyebrow, styles.eyebrow]}>Para hoy</Text>
          {dueToday.slice(0, 3).map((t) => (
            <Pressable key={t.uuid} onPress={() => openTask(t.uuid)} style={styles.dueRow}>
              <View style={styles.dueDot} />
              <Text style={[type.label, styles.dueTitle]} numberOfLines={1}>
                {t.title}
              </Text>
              <Text style={type.meta}>{priorityLabel(t.priority)}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={[type.eyebrow, styles.listsLabel]}>Tus listas</Text>
      <Button
        title="Nueva lista"
        onPress={openCreate}
        icon={<Ionicons name="add" size={20} color={colors.white} />}
        style={styles.newListBtn}
      />
    </View>
  );

  return (
    <View style={styles.screen}>
      <AppHeader variant="brand" userName={displayName} />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.brand} />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <EmptyState
            icon="cloud-offline-outline"
            title="No pudimos cargar tus listas"
            subtitle={error}
            action={
              <Button
                title="Reintentar"
                variant="secondary"
                onPress={onRefresh}
                style={styles.actionBtn}
              />
            }
          />
        </View>
      ) : (
        <FlatList
          data={lists}
          keyExtractor={keyExtractor}
          ListHeaderComponent={Header}
          renderItem={renderItem}
          ItemSeparatorComponent={CardSeparator}
          ListEmptyComponent={
            <EmptyState
              icon="albums-outline"
              title="Todavía no tienes listas"
              subtitle="Crea tu primera lista para empezar a organizar tus tareas."
              action={
                <Button title="Crear lista" onPress={openCreate} style={styles.actionBtn} />
              }
            />
          }
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.brand} />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
  },
  listContent: {
    paddingHorizontal: spacing.screenX,
    paddingBottom: 120,
  },
  cardGap: { height: spacing.md },
  actionBtn: { marginTop: spacing.md },
  headerBlock: { paddingTop: spacing.sm, paddingBottom: spacing.lg },
  subtitle: { marginTop: spacing.xs },
  dueBlock: { marginTop: spacing.xl, gap: spacing.sm },
  eyebrow: { marginBottom: spacing.xs },
  dueRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  dueDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.brand },
  dueTitle: { flex: 1 },
  listsLabel: { marginTop: spacing.section, marginBottom: spacing.md },
  newListBtn: { marginBottom: spacing.lg },
});
