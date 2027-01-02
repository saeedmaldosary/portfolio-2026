import type { Metadata } from "next";

const title = "Toydle – Support";
const description = "Help for parents with the Toydle toy sorting game, and how to reach its developer.";

// Support page for the game "Toydle". It is the Support URL of its App Store listing.
// The facts come from the game's code (toydle-app repo: src/lib/store.tsx, ads.ts, sound.ts, src/app/settings.tsx): change both together.
// The iPhone and iPad version differs (no ads, no year of birth): branch ios-kids, src/lib/ads.ios.ts and edition.ios.ts.
export const metadata: Metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  // Without these two, the page would take over the home page's address and preview from the layout.
  alternates: { canonical: "/toydle/support/" },
  openGraph: { type: "website", title, description, url: "/toydle/support/" },
};

const email = "saeedmaldosary@gmail.com";
const privacy = "/toydle/privacy/";

export default function ToydleSupport() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 space-y-12 leading-7">
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Toydle – Support</h1>
        <p>
          Toydle is a game for children and families: you tidy toys on the shelves of a toy shop. It is made by Saeed Mohammed Saad Aldosari. This page is for parents. Where the Android version and the iPhone and iPad version differ, it says so.
        </p>

        <h2 className="text-lg font-semibold">Contact</h2>
        <p>
          For a problem or a question, a grown-up can write to{" "}
          <a className="underline" href={`mailto:${email}`}>
            {email}
          </a>
          . Please tell us:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>which phone or tablet you have</li>
          <li>the version of the game, if you can find it in your device&apos;s settings</li>
          <li>what happened, and in which level</li>
        </ul>
        <p>Please do not send your child&apos;s name, age or photo. We do not need them to help you.</p>

        <h2 className="text-lg font-semibold">Where is my child&apos;s progress kept?</h2>
        <p>
          On your device. There is no account. Updating the game keeps the progress, but deleting the game deletes it. If your device makes its own backups, a copy may be in there. We have no copy, so we cannot bring it back.
        </p>

        <h2 className="text-lg font-semibold">How do I open the settings?</h2>
        <p>
          Tap the gear at the top of the game&apos;s first screen and answer the multiplication question. The question is there to keep small children out of the settings.
        </p>

        <h2 className="text-lg font-semibold">How do I turn off the sound, the music or the vibration?</h2>
        <p>
          Open the settings. Sounds and music each have their own switch. The switch for sounds also turns off the vibration. On an iPhone, the game is silent too when the phone is in silent mode.
        </p>

        <h2 className="text-lg font-semibold">Which languages does the game have?</h2>
        <p>
          English and Arabic. The game starts in Arabic if your device is set to Arabic, and in English otherwise. You can change the language in the settings.
        </p>

        <h2 className="text-lg font-semibold">Does the game cost anything?</h2>
        <p>
          No. It is free, and there is nothing to buy. The Android version has ads. Some of its video ads are optional and give something in the game, such as a hint. The iPhone and iPad version has no ads.
        </p>

        <h2 className="text-lg font-semibold">Why does the game ask for a year of birth?</h2>
        <p>
          Only the Android version asks, the first time it opens, so that ads are handled correctly for children. The year is not saved and not sent to us. Only the age group (child, teen or adult) is kept on the device. The iPhone and iPad version does not ask.
        </p>

        <h2 className="text-lg font-semibold">My child is stuck in a level</h2>
        <p>
          Tap the owl at the top of the level, then &ldquo;Mix the toys&rdquo;. It is free and can be used as often as needed. There is no timer, and a level cannot be lost.
        </p>

        <h2 className="text-lg font-semibold">The game stops, or an ad on Android does not close</h2>
        <p>
          Close the game completely and open it again. Finished levels are saved. A level that was not finished starts again from its beginning. Levels do not need an internet connection. If it happens again, write to us before you delete the game, because deleting it also deletes the progress.
        </p>

        <h2 className="text-lg font-semibold">Privacy</h2>
        <p>
          Read the{" "}
          <a className="underline" href={privacy}>
            Toydle privacy policy
          </a>
          .
        </p>
      </section>
    </main>
  );
}
