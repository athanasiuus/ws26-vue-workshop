import { defineStore } from "pinia";
import type { Trip } from "@/App.vue";
import { computed, ref } from "vue";

const STORAGE_KEY = 'trips';

// Read the saved trips from LocalStorage; start with an empty array if nothing is saved yet
function loadTrips(): Trip[] {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

export const useTripsStore = defineStore('trips', () => {
    const trips = ref<Trip[]>(loadTrips());

    // Write the current trips array back to LocalStorage (it can only store text, hence JSON)
    function saveTrips(): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(trips.value));
    }

    const tripsInFuture = computed(() => {
        const today = new Date().toISOString().slice(0, 10);
        return trips.value.filter(({ date }) => date >= today);
    });

    function getTripById(id: number): Trip | undefined {
        return trips.value.find((trip) => trip.id === id);
    }

    function addTrip(trip: Omit<Trip, 'id'>): Trip {
        const newTrip: Trip = { ...trip, id: Date.now() };
        trips.value = [...trips.value, newTrip];
        saveTrips();
        return newTrip;
    }

    function removeTrip(id: Trip['id']): void {
        trips.value = trips.value.filter((trip) => trip.id !== id);
        saveTrips();
    }

    return { trips, getTripById, tripsInFuture, addTrip, removeTrip };
})
