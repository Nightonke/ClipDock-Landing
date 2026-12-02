import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "copy-link-auto-download-iphone": {
    "title": "Videos auf dem iPhone allein durch Link-Kopieren automatisch herunterladen",
    "description": "Speichere Videos aus TikTok, Instagram, X oder YouTube ohne App-Wechsel: Mit „Bild im Bild“ und Hintergrunderkennung lädt ClipDock kopierte Freigabelinks automatisch herunter.",
    "intro": "Wer beim Stöbern gleich mehrere Videos speichern möchte, verliert durch ständiges Hin-und-Her-Wechseln zwischen App und Downloader schnell die Geduld. Sobald in ClipDock die Hintergrunderkennung samt „Bild im Bild“ läuft, reicht in unterstützten Apps ein Tippen auf „Link kopieren“ – der Download wandert direkt im Hintergrund in deine Warteschlange.",
    "overview": {
      "title": "Warum „Bild im Bild“ nötig ist und wann sich Auto-Download lohnt",
      "sections": [
        {
          "title": "Warum iOS für die Zwischenablage „Bild im Bild“ verlangt",
          "text": "Aus Datenschutzgründen erlaubt iOS Apps im Hintergrund keinen stillen Zugriff auf deine Zwischenablage. Das schwebende „Bild im Bild“-Fenster mit dem Hinweis „Copy a link to download“ hält ClipDock aktiv genug, um unterstützte Videolinks sofort beim Kopieren zu erkennen."
        },
        {
          "title": "Diese drei Schalter gehören zusammen",
          "text": "Unter „Extraktion“ → „Video“ aktivierst du gemeinsam „Aus Zwischenablage füllen“, „Links automatisch herunterladen“ und „Im Hintergrund erkennen“. Schaltest du in den „Download-Einstellungen“ zusätzlich die Hintergrund-Mitteilungen ein, siehst du per Banner, sobald ein kopierter Link fertig geladen oder fehlgeschlagen ist."
        },
        {
          "title": "Einzelne Clips im Feed vs. komplette YouTube-Playlist",
          "text": "Das Kopieren im Hintergrund ist ideal, wenn du quer durch deinen Feed einzelne Videos verschiedener Creator sammelst. Geht es um eine zusammenhängende Reihe wie eine YouTube-Playlist, lädst du deren Liste deutlich schneller auf einen Schlag im Stapel-Tab.",
          "link": {
            "label": "Eine ganze YouTube-Playlist im Stapel laden",
            "href": "/de/articles/download-youtube-playlist-iphone/"
          }
        },
        {
          "title": "Wann manuelles Einfügen besser passt",
          "text": "Beim automatischen Download greift deine gespeicherte Standardqualität, ohne dass jedes Mal ein Auswahlfenster aufpoppt. Möchtest du Auflösungen gezielt vergleichen oder scheitert ein einzelner Beitrag, füge den Link manuell unter „Extraktion“ → „Video“ ein.",
          "link": {
            "label": "Einen TikTok-Link manuell einfügen und prüfen",
            "href": "/de/articles/download-tiktok-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Nach dem Kopieren startet kein Download",
        "text": "Prüfe zuerst, ob das „Bild im Bild“-Fenster noch sichtbar (oder an den Bildschirmrand geschoben) ist und „Copy a link to download“ anzeigt. Läuft es und passiert trotzdem nichts, füge die Adresse testweise manuell in ClipDock ein – scheitert sie auch dort, ist der Beitrag privat oder nicht unterstützt."
      }
    ],
    "faq": [
      {
        "question": "Läuft die Erkennung weiter, wenn ich das iPhone sperre oder ClipDock schließe?",
        "answer": "Nein. Sperrst du den Bildschirm, schließt „Bild im Bild“ über das X oder beendest ClipDock komplett, bricht die Hintergrunderkennung ab. Öffne ClipDock wieder und prüfe vor weiteren Links, ob „Im Hintergrund erkennen“ und „Bild im Bild“ aktiv sind."
      },
      {
        "question": "Worin liegt der Unterschied zum Laden über einen Profil- oder Playlist-Link?",
        "answer": "Beim Link-Kopieren greifst du gezielt einzelne Beiträge verschiedener Konten ab, während du weiterscrollst. Ein Profil- oder Playlist-Link lädt dagegen viele Videos einer einzigen Quelle gesammelt in einer Liste."
      }
    ],
    "steps": [
      {
        "title": "Zwischenablage- und Hintergrund-Schalter aktivieren",
        "text": "Öffne in ClipDock „Extraktion“ (Extract) → „Video“ und schalte „Aus Zwischenablage füllen“ (Fill from Clipboard), „Links automatisch herunterladen“ (Auto-download Links) sowie „Im Hintergrund erkennen“ (Detect in Background) ein. Für Status-Banner aktivierst du in den „Download-Einstellungen“ noch „Benachrichtigen Sie, wenn Hintergrund-Downloads abgeschlossen sind oder fehlschlagen“."
      },
      {
        "title": "Zur Video-App wechseln und „Bild im Bild“ offen lassen",
        "text": "Wechsle zu TikTok, Instagram, X oder YouTube, während das kleine „Bild im Bild“-Fenster von ClipDock weiterläuft. Sobald darin „Copy a link to download“ steht, ist die Erkennung scharf – stört das Fenster beim Schauen, wische es einfach an den linken oder rechten Bildschirmrand, statt es zu schließen."
      },
      {
        "title": "Freigabelink des gewünschten Videos kopieren",
        "text": "Öffne beim passenden Clip das Teilen-Menü und tippe auf „Link kopieren“ (Copy link). Du bleibst einfach in deinem Feed – ClipDock übernimmt die URL automatisch im Hintergrund und legt den Download an."
      },
      {
        "title": "Aufgaben nach dem Stöbern in „Verwaltung“ prüfen",
        "text": "Gib jedem Link nach dem Kopieren einen kurzen Moment Zeit, bis er erkannt wurde. Bist du mit dem Stöbern fertig, kontrolliere in ClipDock unter „Verwaltung“ (Manager) die Reiter für laufende, abgeschlossene und fehlgeschlagene Aufgaben und sichere die fertigen Clips in Fotos."
      }
    ],
    "exampleNote": "Die Aufnahme zeigt, wie kopierte Links im Hintergrund erkannt und Download-Aufgaben erstellt werden. Eine Mitteilung bedeutet nicht, dass jede Datei bereits vollständig heruntergeladen oder in Fotos gespeichert wurde."
  },
  "copy-tiktok-links-background": {
    "title": "Beim TikTok-Schauen Links kopieren und herunterladen",
    "description": "Kopiere beim TikTok-Schauen auf iPhone oder iPad einzelne Videolinks. Die Hintergrunderkennung von ClipDock erstellt daraus Downloads, deren Ergebnisse du anschließend prüfst.",
    "intro": "Wenn du einzelne Videos verschiedener Profile speichern möchtest, passt das Kopieren ihrer Links besser zu deiner Auswahl. Richte zuerst die automatischen Downloads in ClipDock ein und kehre dann zu TikTok zurück.",
    "tips": [
      {
        "title": "Wann ist ein Download über den Profillink sinnvoller?",
        "text": "Für mehrere Beiträge desselben Profils eignet sich der Profillink. Wenn du wenige Beiträge verschiedener Profile auswählen möchtest, kopiere die Links weiterhin einzeln."
      }
    ],
    "faq": [
      {
        "question": "Warum gibt es dafür eine eigene TikTok-Anleitung?",
        "answer": "In der normalen Anleitung fügst du den Link manuell in ClipDock ein. Hier erstellst du Downloads allein durch Kopieren, während du TikTok ansiehst."
      },
      {
        "question": "Was mache ich bei einer Berechtigungsabfrage?",
        "answer": "Erlaube die für Zwischenablage oder Mitteilungen benötigten Zugriffe. Hast du die Abfrage geschlossen, kehre zu ClipDock zurück und prüfe, ob die Funktion bereit ist, bevor du weitere Links kopierst."
      }
    ],
    "steps": [
      {
        "title": "Automatischen Download und Hintergrunderkennung einschalten",
        "text": "Öffne in ClipDock „Extraktion“ (Extract) → „Video“. Aktiviere „Aus Zwischenablage füllen“ (Fill from Clipboard), „Links automatisch herunterladen“ (Auto-download Links) und „Im Hintergrund erkennen“ (Detect in Background). Für Download-Mitteilungen aktiviere in den „Download-Einstellungen“ die Option „Benachrichtigen Sie, wenn Hintergrund-Downloads abgeschlossen sind oder fehlschlagen“ und erteile die Mitteilungsberechtigung."
      },
      {
        "title": "Zu TikTok zurückkehren und Bild im Bild laufen lassen",
        "text": "Kehre zu TikTok zurück und lasse das Bild-im-Bild-Fenster von ClipDock geöffnet. Sobald der Hinweis zum Kopieren eines Links erscheint (Copy a link to download), kannst du die gewünschten Beiträge auswählen."
      },
      {
        "title": "Teilen-Menü öffnen und Link kopieren",
        "text": "Tippe beim gewünschten Video auf Teilen und wähle „Link kopieren“ (Copy link). Danach kannst du weitersurfen, ohne zwischen Apps zu wechseln. Schiebe das Fenster bei Bedarf wie beschrieben an den Bildschirmrand und lasse Bild im Bild geöffnet."
      },
      {
        "title": "Weitersurfen und Ergebnisse prüfen",
        "text": "Kopiere zunächst einen Link und vergewissere dich, dass ClipDock ihn empfangen hat. Lass beim Weitersurfen Bild im Bild laufen. Prüfe anschließend unter „Verwaltung“ (Manager) abgeschlossene und fehlgeschlagene Aufgaben und speichere die gewünschten Dateien in Fotos."
      }
    ],
    "exampleNote": "Die Aufnahme zeigt, wie kopierte Links im Hintergrund erkannt und Download-Aufgaben erstellt werden. Eine Mitteilung bedeutet nicht, dass jede Datei bereits vollständig heruntergeladen oder in Fotos gespeichert wurde."
  }
};
