import "server-only";
import { getAdminFirestore } from "@/lib/firebase-admin";

export interface Spot {
  id: string;
  name: string;
  address: string;
  facilities: string[];
  imageUrl: string;
  description?: string;
  latitude?: number;
  longitude?: number;
}

export interface ScheduleItem {
  id: string;
  title: string;
  dayLabel: string;
  timeStart: string;
  timeEnd: string;
  location: string;
  date?: string;
  description?: string;
  latitude?: number;
  longitude?: number;
}

export interface CommunityStats {
  memberCount: number;
  spotCount: number;
  eventsHeldCount: number;
}

const FALLBACK_STATS: CommunityStats = {
  memberCount: 150,
  spotCount: 12,
  eventsHeldCount: 30,
};

// Existing `locations` documents predate the `status` field, so most have
// it unset. The Flutter app already treats a missing status as "verified"
// (see SpotModel.fromMap's default), so we mirror that here instead of
// filtering with `.where("status", "==", "verified")`, which would only
// match documents that explicitly set the field.
function isVerifiedSpot(status: unknown) {
  return status === undefined || status === "verified";
}

export async function getFeaturedSpots(limit = 3): Promise<Spot[]> {
  try {
    const db = getAdminFirestore();
    const snapshot = await db.collection("locations").get();

    return snapshot.docs
      .filter((doc) => isVerifiedSpot(doc.data().status))
      .map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name ?? "",
          address: data.address ?? "",
          facilities: Array.isArray(data.facilities) ? data.facilities : [],
          imageUrl: data.imageUrl || "/images/logo-mark.png",
          description: data.description || undefined,
          latitude: (data.latitude as number | undefined) ?? undefined,
          longitude: (data.longitude as number | undefined) ?? undefined,
          rating: (data.rating as number | undefined) ?? 0,
        };
      })
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit)
      .map(({ rating: _rating, ...spot }) => spot);
  } catch (error) {
    console.error("Failed to fetch spots from Firestore:", error);
    return [];
  }
}

export async function getGalleryPhotos(limit = 5): Promise<string[]> {
  try {
    const db = getAdminFirestore();
    const snapshot = await db.collection("locations").get();

    const urls = snapshot.docs
      .filter((doc) => isVerifiedSpot(doc.data().status))
      .flatMap((doc) => {
        const data = doc.data();
        if (Array.isArray(data.imageUrls)) return data.imageUrls as string[];
        return data.imageUrl ? [data.imageUrl as string] : [];
      })
      .filter(Boolean);

    return urls.slice(0, limit);
  } catch (error) {
    console.error("Failed to fetch gallery photos from Firestore:", error);
    return [];
  }
}

export async function getUpcomingSchedules(limit = 3): Promise<ScheduleItem[]> {
  try {
    const db = getAdminFirestore();
    // Sorted in-memory instead of `.orderBy("date")` to avoid requiring a
    // composite Firestore index for the `status == active` + date query.
    const snapshot = await db
      .collection("schedules")
      .where("status", "==", "active")
      .get();

    return snapshot.docs
      .map((doc) => {
        const data = doc.data();
        const parsedDate: Date | undefined = data.date?.toDate?.();
        return {
          id: doc.id,
          title: data.title ?? "",
          dayLabel: data.dayLabel ?? "",
          timeStart: data.timeStart ?? "",
          timeEnd: data.timeEnd ?? "",
          location: data.location ?? "",
          description: data.description || undefined,
          latitude: (data.latitude as number | undefined) ?? undefined,
          longitude: (data.longitude as number | undefined) ?? undefined,
          sortDate: parsedDate ?? new Date(0),
          date: parsedDate?.toISOString(),
        };
      })
      .sort((a, b) => a.sortDate.getTime() - b.sortDate.getTime())
      .slice(0, limit)
      .map(({ sortDate: _sortDate, ...schedule }) => schedule);
  } catch (error) {
    console.error("Failed to fetch schedules from Firestore:", error);
    return [];
  }
}

export async function getCommunityStats(): Promise<CommunityStats> {
  try {
    const db = getAdminFirestore();
    const [memberSnap, locationsSnap, eventSnap] = await Promise.all([
      db.collection("users").count().get(),
      db.collection("locations").get(),
      db.collection("schedules").where("status", "==", "completed").count().get(),
    ]);

    const spotCount = locationsSnap.docs.filter((doc) =>
      isVerifiedSpot(doc.data().status)
    ).length;

    return {
      memberCount: memberSnap.data().count,
      spotCount,
      eventsHeldCount: eventSnap.data().count,
    };
  } catch (error) {
    console.error("Failed to fetch community stats from Firestore:", error);
    return FALLBACK_STATS;
  }
}
