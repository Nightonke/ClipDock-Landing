import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "extract-youtube-subtitles-iphone": {
    "title": "YouTube-Untertitel auf dem iPhone als SRT oder VTT herunterladen",
    "description": "Lade vorhandene YouTube-Untertitel (inklusive automatisch erzeugter Spuren) mit ClipDock auf iPhone oder iPad herunter – wähle SRT, VTT oder weitere Formate und speichere in Dateien.",
    "intro": "YouTube zeigt Untertitel zwar direkt im Player an, bietet in der App und im Browser aber keine Möglichkeit, die Textspuren als Datei zu speichern. Wenn du ein Zitat nachschlagen, Notizen sichern oder eigene Videos weiterbearbeiten möchtest, extrahiert ClipDock alle bereits auf YouTube hinterlegten Untertitelspuren direkt aus dem Videolink.",
    "overview": {
      "title": "Vor dem Export: Was extrahiert wird und welches Format passt",
      "sections": [
        {
          "title": "Nur vorhandene YouTube-Untertitel – keine automatische Transkription",
          "text": "ClipDock liest ausschließlich Untertitelspuren aus, die bereits auf YouTube existieren – entweder vom Kanal hochgeladen oder von YouTube automatisch erstellt („auto-generated“). Hat ein Video gar keine Untertitel hinterlegt, kann das Werkzeug keinen neuen Text aus der Audiospur erzeugen und übersetzt auch nicht automatisch in andere Sprachen."
        },
        {
          "title": "SRT, VTT oder TTML – welches Format solltest du wählen?",
          "text": "Für die meisten Schnittprogramme, Videoplayer und Text-Tools ist „SRT“ der unkomplizierteste Standard. Wenn du die Datei in einen Webplayer einbindest, eignet sich meist „VTT“; speziell für bestimmte Plattformen oder Skripte stehen zusätzlich „TTML“, „JSON3“, „SRV1“, „SRV2“ und „SRV3“ bereit. Prüfe nach der Spurenwahl, welche Formate für deinen Track tatsächlich verfügbar sind."
        },
        {
          "title": "Warum Untertitel in „Dateien“ und nicht in Fotos landen",
          "text": "Untertitel sind reine Textdateien und erscheinen deshalb nicht in der Apple Fotos-App. Nach dem Export sicherst du sie über „In Dateien sichern“ in iCloud Drive oder „Auf meinem iPhone“ – oder schickst sie per „Teilen“ direkt an Notizen, Mail oder einen Editor."
        },
        {
          "title": "Du brauchst zusätzlich das Video selbst?",
          "text": "Wenn dir die Textspur allein nicht reicht und du das Video für eigene Zwecke oder mit Erlaubnis komplett offline ablegen möchtest, lade den Clip separat über den Video-Downloader.",
          "link": {
            "label": "Stattdessen das YouTube-Video herunterladen",
            "href": "/de/articles/download-youtube-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Es werden keine Untertitel gefunden",
        "text": "Öffne das Video zuerst normal in YouTube und prüfe über das Zahnrad- bzw. CC-Symbol, ob dort überhaupt Untertitel auswählbar sind. Ohne hinterlegte Spur liefert auch ClipDock kein Ergebnis; sind welche vorhanden, kontrolliere Link und Internetverbindung."
      },
      {
        "title": "Namen oder Fachbegriffe im Text sind falsch geschrieben",
        "text": "Mit „auto-generated“ markierte Spuren stammen aus der automatischen Spracherkennung von YouTube. Gleiche vor allem Eigennamen, Fachwörter und Zeitstempel nach dem Export kurz mit dem Video ab, bevor du den Text übernimmst."
      }
    ],
    "faq": [
      {
        "question": "Kann ich auch automatisch erzeugte YouTube-Untertitel speichern?",
        "answer": "Ja, sofern YouTube sie für das Video bereitstellt. In der Spurenliste erkennst du solche Spuren direkt am Zusatz „auto-generated“."
      },
      {
        "question": "Lassen sich mehrere Sprachen gleichzeitig exportieren?",
        "answer": "Ja. Markiere einfach alle gewünschten Sprachen einzeln oder tippe auf „Alle auswählen“ und exportiere sie gemeinsam über „Untertitel exportieren“. Zur Wahl stehen alle Spuren, die beim Video hinterlegt sind."
      },
      {
        "question": "Kann ClipDock Videos transkribieren oder Untertitel automatisch übersetzen?",
        "answer": "Nein. Die Funktion extrahiert nur bereits vorhandene YouTube-Untertitel. Sie übersetzt nicht automatisch und erzeugt keine Untertitel für Videos ohne Untertitel."
      },
      {
        "question": "Warum tauchen die exportierten Untertitel nicht in Apple Fotos auf?",
        "answer": "Weil SRT, VTT und die übrigen Formate Textdateien sind. Wähle beim Export „In Dateien sichern“, um sie in der Dateien-App abzulegen, oder nutze „Teilen“ für den direkten Versand an eine andere App."
      }
    ],
    "steps": [
      {
        "title": "YouTube-Videolink kopieren und in „Untertitel“ einfügen",
        "text": "Kopiere in YouTube den Freigabelink eines einzelnen Videos. Öffne in ClipDock unten „Extraktion“ (Extract), wechsle oben zum Reiter „Untertitel“ (Subtitles) und tippe auf „Einfügen“ (Paste), um die Adresse einzusetzen."
      },
      {
        "title": "Verfügbare Untertitelspuren abrufen",
        "text": "Kontrolliere den Link und tippe auf „Extrahieren“ (Extract). Während die Anzeige „Untertitel werden extrahiert…“ (Extracting captions…) läuft, liest ClipDock alle auf YouTube vorhandenen Textspuren dieses Videos aus."
      },
      {
        "title": "Gewünschte Sprachen und Spuren markieren",
        "text": "Tippe links auf die Kreise neben den benötigten Sprachen – oder nutze „Alle auswählen“ (Select all). Achte auf den Hinweis „auto-generated“, falls dir wichtig ist, ob es sich um manuelle oder automatische Untertitel handelt."
      },
      {
        "title": "Exportformat wie SRT oder VTT festlegen",
        "text": "Tippe auf „Format: SRT“, um das Menü „Untertitelformat“ (Caption format) zu öffnen. Wähle SRT, VTT, TTML, JSON3, SRV1, SRV2 oder SRV3 und prüfe unter den markierten Spuren, ob das gewählte Format unterstützt wird.",
        "sections": [
          {
            "title": "Welches Format in der Praxis passt",
            "text": "Mit SRT liegst du für Schnittprogramme, Player und das reine Mitlesen fast immer richtig. Für HTML5-Webplayer ist oft VTT gefragt – richte dich im Zweifel nach den Vorgaben deiner Ziel-App."
          }
        ]
      },
      {
        "title": "Untertitel exportieren und in „Dateien“ sichern",
        "text": "Tippe auf „Untertitel exportieren“ (Export captions) – die Zahl in Klammern zeigt, wie viele Spuren du gewählt hast. Im Menü „Exportieren nach“ (Export to) entscheidest du dich für „In Dateien sichern“ (Save to Files) oder „Teilen“ (Share).",
        "sections": [
          {
            "title": "Dauerhaft in der Dateien-App ablegen",
            "text": "Über „In Dateien sichern“ wählst du einen Ordner in iCloud Drive oder lokal auf dem iPhone und bestätigst den Speicherort. Öffne anschließend die Dateien-App, um die fertigen Dateien direkt aufzurufen."
          },
          {
            "title": "Direkt an eine App oder per AirDrop teilen",
            "text": "Mit „Teilen“ öffnet sich das iOS-Teilen-Menü für Messenger, Notizen-Apps oder AirDrop. Nutze die exportierten Untertitel nur für Inhalte, die dir gehören oder für die du eine Nutzungsberechtigung besitzt."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots zeigen die englische App-Oberfläche mit zwei verfügbaren englischen Untertitelspuren. Gezeigt wird der Ablauf bis zum Exportmenü, kein abgeschlossener Speichervorgang. Die Funktion extrahiert vorhandene Untertitel und übersetzt oder transkribiert nicht."
  }
};
