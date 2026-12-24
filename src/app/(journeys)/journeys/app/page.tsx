import { redirect } from 'next/navigation';

/** The app screen opens on the demo's hero property. */
export default function AppHome() {
  redirect('/journeys/app/properties/maui');
}
