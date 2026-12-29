import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "copy-link-auto-download-iphone": {
    "title": "Auf dem iPhone mit „Link kopieren“ einen Videodownload starten",
    "description": "So richtest du automatische Downloads in ClipDock ein und prüfst, ob die App einen kopierten Videolink im Hintergrund erkannt hat.",
    "intro": "Lass das Bild-in-Bild-Fenster von ClipDock geöffnet, wenn du in einer anderen App Links kopierst. Probiere es zuerst mit einem Beitrag und prüfe unter „Verwaltung“, ob der Auftrag erscheint.",
    "overview": {
      "title": "Wann startet ein Download?",
      "sections": [
        {
          "title": "So nutzt ClipDock „Bild im Bild“",
          "text": "Aus Datenschutzgründen erlaubt iOS Apps im Hintergrund keinen stillen Zugriff auf deine Zwischenablage. Solange das kleine Videofenster läuft, prüft ClipDock in kurzen Abständen, ob du einen neuen Link kopiert hast. Kopierst du zwei Links direkt hintereinander, kann der erste schon überschrieben sein."
        },
        {
          "title": "Nur einfügen oder gleich herunterladen?",
          "text": "Mit „Aus Zwischenablage füllen“ erscheint der Link beim Öffnen von ClipDock im Eingabefeld. Du entscheidest, ob du ihn laden willst. Mit „Links automatisch herunterladen“ startet die App selbst den Auftrag. Soll das auch beim Scrollen in einer anderen App funktionieren, schalte „Im Hintergrund erkennen“ ein."
        },
        {
          "title": "Mehrere Folgen derselben Playlist laden",
          "text": "Wenn bei dir unter „Extraktion“ der Reiter „Stapel“ erscheint, kannst du dort den Playlist-Link einfügen und die Folgen auswählen. So musst du die Links nicht einzeln kopieren.",
          "link": {
            "label": "Folgen aus einer YouTube-Playlist laden",
            "href": "/de/articles/download-youtube-playlist-iphone/"
          }
        },
        {
          "title": "Die Auflösung selbst wählen",
          "text": "Automatische Downloads verwenden die „Standard-Downloadqualität“. Willst du die Formate vergleichen, schalte „Links automatisch herunterladen“ aus und aktiviere in den „Download-Einstellungen“ die Option „Nach Qualität für manuelle Downloads fragen“.",
          "link": {
            "label": "Einen TikTok-Link manuell einfügen und prüfen",
            "href": "/de/articles/download-tiktok-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "In der Liste fehlt ein Video",
        "text": "Prüfe die Internetverbindung und öffne den kopierten Link. Führt er zum richtigen Video? Sieh unter „Verwaltung“ nach, ob der Download schon läuft oder die Datei bereits vorliegt. Fehlt der Eintrag, füge den Link von Hand ein. Klappt das, prüfe die drei Schalter und das Bild-in-Bild-Fenster. Scheitert auch der manuelle Download, öffne die Fehlermeldung beim Auftrag."
      }
    ],
    "faq": [
      {
        "question": "Wie beende ich die automatische Erkennung?",
        "answer": "Schließe das Bild-in-Bild-Fenster über das X, um die laufende Erkennung im Hintergrund zu beenden. Soll auch beim nächsten Öffnen kein Download von selbst starten, schalte „Links automatisch herunterladen“ aus. Damit deaktivierst du zugleich „Im Hintergrund erkennen“."
      },
      {
        "question": "Brauche ich für jeden Download eine Mitteilung?",
        "answer": "Nein. Auch ohne Banner kannst du unter „Verwaltung“ nachsehen, ob der Auftrag läuft, fertig ist oder auf einen Fehler gestoßen ist. Mitteilungen für abgeschlossene und fehlgeschlagene Downloads schaltest du in den „Download-Einstellungen“ ein."
      }
    ],
    "steps": [
      {
        "title": "Die Hintergrunderkennung einschalten",
        "text": "Öffne „Extraktion“ und wähle „Video“, falls mehrere Reiter erscheinen. Klappe bei Bedarf die „Zwischenablageeinstellungen“ auf. Schalte „Im Hintergrund erkennen“ (Detect in Background) ein. ClipDock aktiviert dabei auch „Aus Zwischenablage füllen“ und „Links automatisch herunterladen“."
      },
      {
        "title": "Zur Video-App wechseln",
        "text": "Öffne zum Beispiel TikTok. Warte im kleinen Fenster auf „Copy a link to download“. Verdeckt das Fenster den Teilen-Pfeil, wische es an den Bildschirmrand."
      },
      {
        "title": "Einen Videolink kopieren",
        "text": "Tippe beim Video auf „Teilen“ und dann auf „Link kopieren“. Das kleine Fenster meldet, wenn der Download startet. Warte auf diese Rückmeldung, bevor du den nächsten Link kopierst."
      },
      {
        "title": "Den Download in ClipDock prüfen",
        "text": "Öffne „Verwaltung“ (Manager). Unter „Aktiv“ siehst du laufende Aufträge, unter „Fehler“ die fehlgeschlagenen. Öffne das Video unter „Fertig“ und wähle bei Bedarf „In Fotos speichern“."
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
