<script setup lang="ts">
import { useTripsStore } from '@/state/useTripsStore.ts';
import { storeToRefs } from 'pinia';
import TripListItem from './TripListItem.vue';
const tripsStore = useTripsStore();
// storeToRefs keeps the list reactive, so it updates right away after adding/deleting
const { trips } = storeToRefs(tripsStore);

const vHighlight = {
  mounted: (el: HTMLElement) => {
    el.classList.add('is-highlight')
  }
}

const onTripDeleted = (id: number) => {
    tripsStore.removeTrip(id);
}
</script>

<template>
  <h2 v-highlight>You have so many trips!</h2>
  <ul>
    <TripListItem v-for="trip in trips" :key="trip.id" :trip="trip" @trip-deleted="onTripDeleted" />
    <li v-if="trips.length === 0">There are no trips yet.</li>
  </ul>
</template>

<style scoped>
.is-highlight {
    color: yellow;
}
</style>
