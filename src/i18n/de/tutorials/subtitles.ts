import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "extract-youtube-subtitles-iphone": {
    "title": "YouTube-Untertitel auf dem iPhone als SRT oder VTT herunterladen",
    "description": "So wählst du in ClipDock vorhandene YouTube-Untertitel aus, prüfst nach einem Formatwechsel die Sprache und sicherst die Datei als SRT oder VTT.",
    "intro": "Wenn du unter „Extraktion“ den Reiter „Untertitel“ (Subtitles) siehst, kannst du dort den Link eines YouTube-Videos einfügen. ClipDock zeigt dir, welche Untertitelspuren es für diesen Link abrufen konnte.",
    "overview": {
      "title": "Welche Spur brauche ich?",
      "sections": [
        {
          "title": "Zwei Einträge für dieselbe Sprache",
          "text": "Im Beispiel stehen zwei englische Spuren zur Wahl. Der Zusatz „auto-generated“ kennzeichnet Untertitel, die YouTube per Spracherkennung erstellt hat. Prüfe bei mehreren Einträgen derselben Sprache, welchen du markiert hast."
        },
        {
          "title": "SRT oder VTT",
          "text": "Viele Schnittprogramme lesen SRT. Für einen Webplayer ist oft VTT gefragt. Schau vor dem Export nach, welches Format deine App importieren kann."
        },
        {
          "title": "Die Datei mit dem Video abgleichen",
          "text": "Importiere die Untertitel zusammen mit genau der Videofassung, zu der sie gehören. Vergleiche die erste und eine spätere Textzeile mit dem gesprochenen Satz. Wenn du nur das Video am Anfang gekürzt hast, setzen die Untertitel zu spät ein."
        },
        {
          "title": "Auch das Video speichern",
          "text": "Für den Untertitelexport reicht der Link. Möchtest du die Datei später zusammen mit dem Video nutzen, kannst du eigene oder zum Download freigegebene Videos separat laden.",
          "link": {
            "label": "Das passende YouTube-Video herunterladen",
            "href": "/de/articles/download-youtube-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Es werden keine Untertitel gefunden",
        "text": "Prüfe in YouTube, ob du bei diesem Video Untertitel einschalten kannst. Sind dort welche vorhanden, kontrolliere den Videolink und die Verbindung. Es kann vorkommen, dass ClipDock nur einen Teil der Spuren oder gar keine abruft."
      },
      {
        "title": "Umlaute, Namen und Fachbegriffe prüfen",
        "text": "Sieh nach dem Import nach, ob ä, ö, ü und ß richtig erscheinen. Sind die Zeichen lesbar, aber Namen oder Fachbegriffe falsch geschrieben, höre die betreffende Stelle im Video noch einmal an. Das lohnt sich besonders bei automatischen Untertiteln."
      }
    ],
    "faq": [
      {
        "question": "Kann ich auch automatisch erzeugte YouTube-Untertitel speichern?",
        "answer": "Ja, wenn die automatisch erzeugte Spur in ClipDock angezeigt wird und das gewählte Format unterstützt."
      },
      {
        "question": "Lassen sich mehrere Sprachen gleichzeitig exportieren?",
        "answer": "Ja. Tippe auf „Alle auswählen“, um alle für das gewählte Format verfügbaren Spuren zu markieren. Entferne die Häkchen bei den Sprachen, die du nicht brauchst."
      },
      {
        "question": "Entsteht beim Abruf auch eine Übersetzung oder ein Transkript?",
        "answer": "Nein. Die Linkfunktion liest vorhandene Textspuren aus. Sie übersetzt nicht automatisch und erzeugt keine Untertitel aus der Tonspur."
      },
      {
        "question": "Wo finde ich die gespeicherten Untertitel?",
        "answer": "Öffne in der Dateien-App den Ordner, den du beim Export gewählt hast. SRT und VTT sind Textdateien und erscheinen deshalb nicht in Fotos."
      }
    ],
    "steps": [
      {
        "title": "Den Videolink einfügen",
        "text": "Kopiere in YouTube den Link eines einzelnen Videos. Öffne in ClipDock „Extraktion“ → „Untertitel“ und tippe auf „Einfügen“."
      },
      {
        "title": "Die Spuren abrufen",
        "text": "Tippe auf „Extrahieren“ (Extract). Warte, bis die Liste der verfügbaren Sprachen erscheint."
      },
      {
        "title": "Die Sprache wählen",
        "text": "Tippe auf den Kreis neben der gewünschten Spur. Unter jeder Sprache stehen die verfügbaren Dateiformate."
      },
      {
        "title": "Das Dateiformat festlegen",
        "text": "Öffne „Format: SRT“. Das Menü bietet auch VTT, TTML, JSON3, SRV1, SRV2 und SRV3 an.",
        "sections": [
          {
            "title": "Nach dem Formatwechsel die Häkchen prüfen",
            "text": "Unterstützt eine markierte Spur das neue Format nicht, entfällt die Auswahl. ClipDock kann dann eine andere Spur markieren. Prüfe deshalb Sprache und Anzahl noch einmal."
          }
        ]
      },
      {
        "title": "Die markierten Spuren exportieren",
        "text": "Tippe auf „Untertitel exportieren“. Die Zahl in Klammern gibt an, wie viele Spuren du ausgewählt hast.",
        "sections": [
          {
            "title": "Einen Ordner wählen",
            "text": "Wähle „In Dateien sichern“ (Save to Files) und bestätige den Ordner in iCloud Drive oder unter „Auf meinem iPhone“."
          },
          {
            "title": "Die Datei direkt weitergeben",
            "text": "Über „Teilen“ kannst du die Dateien an eine andere App oder per AirDrop weitergeben. Nutze die exportierten Untertitel nur für Inhalte, die dir gehören oder für die du eine Nutzungsberechtigung besitzt."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots zeigen die englische App-Oberfläche mit zwei verfügbaren englischen Untertitelspuren. Gezeigt wird der Ablauf bis zum Exportmenü, kein abgeschlossener Speichervorgang. Die Funktion extrahiert vorhandene Untertitel und übersetzt oder transkribiert nicht."
  }
};
