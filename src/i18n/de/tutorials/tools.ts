import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "video-to-gif-iphone": {
    "title": "Video auf dem iPhone in ein GIF umwandeln",
    "description": "Die Apple Fotos-App kann keine echten GIF-Dateien exportieren. So wandelst du ein iPhone-Video mit ClipDock in ein kompaktes GIF um – mit optimaler Dauer, Bildrate und Breite.",
    "intro": "Die iPhone-Fotos-App kann zwar ein Live Photo in eine Endlosschleife verwandeln, exportiert aber kein normales Video als eigenständige .gif-Datei für WhatsApp, Discord, Slack oder Foren. Mit ClipDock wandelst du Clips direkt auf dem Gerät um und steuerst Länge, Bildrate und Pixelbreite gezielt, damit das GIF scharf bleibt und nicht riesig wird.",
    "overview": {
      "title": "Vor dem Export: Warum GIFs groß werden und welche Werte sich bewähren",
      "sections": [
        {
          "title": "Warum Apple Fotos und Kurzbefehle oft nicht reichen",
          "text": "In der iOS-Fotos-App fehlt eine GIF-Exportfunktion komplett. Über Apple Kurzbefehle lässt sich zwar ein einfaches GIF erzeugen, aber ohne präzise Steuerung von Ausschnitt, Bildrate und Pixelbreite – die Dateien werden dort schnell unnötig groß."
        },
        {
          "title": "Warum ein kurzes GIF größer sein kann als das Original-MP4",
          "text": "Moderne iPhone-Videos nutzen H.264 oder HEVC und speichern nur Bildänderungen zwischen den Frames. Ein GIF legt dagegen jedes Einzelbild separat mit einer 256-Farben-Palette ab. Deshalb treiben zusätzliche Sekunden, hohe Breite und hohe Bildrate die Dateigröße extrem schnell nach oben – 2 bis 6 Sekunden sind in der Praxis meist ideal."
        },
        {
          "title": "Bewährte Startwerte (kostenlos vs. VIP)",
          "text": "Für Reaktionen und Messenger-Chats ist „Benutzerdefiniert“ mit 8 fps und 360 Pixeln Breite ein sehr guter Startwert: Das getestete 6-Sekunden-Beispiel kommt auf rund 48 Bilder bei einer Schätzung von ca. 1,2 MB. Bei schnellen Bewegungen oder App-Demos lohnen 12 fps und 540 Pixel; lehnt ein Chat die Dateigröße ab, reduziere auf 240 Pixel oder 6 fps. Über 10 Sekunden, 15/24 fps, 720 Pixel Breite sowie die Presets Klar*, Glatt* und Lang* sind VIP-Funktionen."
        },
        {
          "title": "Wann ein Live Photo oder kurzes Video besser passt",
          "text": "GIF unterstützt keinen Ton und zeigt bei Farbverläufen sichtbare Stufen. Wenn Ton erhalten bleiben soll oder die Animation nur auf iOS geteilt wird, ist ein Live Photo oder ein kurz zugeschnittenes MP4 oft die bessere Wahl.",
          "link": {
            "label": "Stattdessen ein Video in ein Live Photo mit Ton umwandeln",
            "href": "/de/articles/video-to-live-photo-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Das GIF ist zu groß oder kommt nur als Standbild an",
        "text": "Kürze zuerst die Laufzeit – zwei Sekunden weniger sparen deutlich mehr Platz als reine Qualitätsabstriche – und senke erst danach Breite oder Bildrate Schritt für Schritt. Sieht der Empfänger nur ein unbewegtes Bild, versende die Datei über „Datei teilen“ als echte GIF-Datei statt einen Screenshot zu schicken."
      }
    ],
    "faq": [
      {
        "question": "Kann ein aus einem Video erstelltes GIF Ton enthalten?",
        "answer": "Nein. Das GIF-Format speichert grundsätzlich keine Audiospur. Wenn der Ton wichtig ist, exportiere stattdessen ein kurz geschnittenes Video oder ein Live Photo."
      },
      {
        "question": "Welche GIF-Einstellungen sind kostenlos und welche erfordern VIP?",
        "answer": "„Benutzerdefiniert“ mit bis zu 10 Sekunden Länge, 6/8/12 fps sowie 240/360/540 Pixeln Breite ist kostenlos. Optionen mit Stern – länger als 10 Sekunden, 15 oder 24 fps, 720 Pixel Breite sowie die Voreinstellungen Klar*, Glatt* und Lang* – erfordern VIP."
      }
    ],
    "steps": [
      {
        "title": "„Video in GIF“ in Verarbeitung öffnen",
        "text": "Wechsle unten in ClipDock zum Tab „Verarbeitung“ (Process) und tippe auf „Video in GIF“ (Video to GIF). Die Umwandlung erfolgt lokal auf deinem iPhone oder iPad; die Beispielbilder zeigen die englischen Bedienelemente."
      },
      {
        "title": "Video aus Fotos oder Dateien laden",
        "text": "Wähle unter „Video auswählen“ (Select Video) entweder „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files). Du kannst jeden lokalen Clip direkt nutzen, ohne ihn vorher herunterzuladen."
      },
      {
        "title": "Die entscheidende Bewegung im Clipbereich eingrenzen",
        "text": "Prüfe das geladene Video in der Vorschau und grenze unter „Clipbereich“ (Clip Range) genau die gewünschte Aktion ein. Im Beispiel ist „Benutzerdefiniert“ (Custom) mit einem Ausschnitt von rund 6 Sekunden gewählt.",
        "sections": [
          {
            "title": "Benutzerdefiniert vs. Voreinstellungen mit Stern",
            "text": "Mit „Benutzerdefiniert“ stellst du alle Parameter kostenlos selbst ein. „Klar*“ (Clear*), „Glatt*“ (Smooth*) und „Lang*“ (Long*) sind VIP-Presets für mehr Schärfe, flüssigere Bewegung oder längere Clips."
          },
          {
            "title": "Unnötige Sekunden vorab abschneiden",
            "text": "Ziehe beide Griffe präzise an Anfang und Ende der eigentlichen Bewegung. Startzeit, Endzeit und Gesamtdauer werden direkt darüber eingeblendet. Bis 10 Sekunden bleibt der Export kostenlos und deutlich handlicher."
          }
        ]
      },
      {
        "title": "Bildrate, Breite und Größenschätzung abstimmen",
        "text": "Scrolle zu „Bildrate“ (Frame Rate), „Breite“ (Width) und der geschätzten Dateigröße, prüfe die Werte und tippe auf „Start Verarbeitung“ (Start Processing). Das Beispiel nutzt 8 fps und 360 Pixel Breite – geschätzt rund 48 Bilder und ca. 1,2 MB.",
        "sections": [
          {
            "title": "Bildrate (6 bis 24* fps)",
            "text": "6 fps wirkt leicht abgehackt, drückt aber bei ruhigen Szenen die Dateigröße stark. 8 fps ist ein ausgewogener Standard für Reaktionen, 12 fps eignet sich besser für schnelle Bewegungen und Bildschirmaufnahmen. 15* und 24* fps erfordern VIP und erzeugen deutlich größere Dateien."
          },
          {
            "title": "Breite (240 bis 720* Pixel)",
            "text": "360 Pixel reichen in mobilen Chats völlig aus; 540 Pixel sind sinnvoll, wenn kleiner Text im Bild lesbar bleiben soll. 720* Pixel erfordert VIP – ein Hochskalieren über die Originalauflösung hinaus bringt keine zusätzliche Schärfe."
          },
          {
            "title": "Größenschätzung als Richtwert nutzen",
            "text": "Die Bildzahl ergibt sich aus Dauer mal Bildrate (6 Sekunden × 8 fps ≈ 48 Bilder). Wie groß die fertige Datei wirklich wird, hängt zusätzlich von Bewegung und Farbvielfalt im Bild ab – prüfe bei strengen Upload-Limits daher die exportierte Datei."
          }
        ]
      },
      {
        "title": "GIF sichern oder direkt teilen",
        "text": "Sobald „Verarbeitung abgeschlossen“ (Processing Complete) erscheint, sichere die Animation über „In Fotos speichern“ (Save to Photos) oder versende sie per „Datei teilen“ (Share File) direkt an Messenger oder Dateien. „Fertig“ (Done) schließt die Ansicht ohne zu speichern.",
        "sections": []
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt die deutschen Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Das Beispiel exportiert mit „Benutzerdefiniert“, 8 fps und 360 Pixel Breite ein GIF von etwa 6 Sekunden. Die konkreten Werte der kostenpflichtigen Voreinstellungen wurden nicht geprüft."
  },
  "video-to-live-photo-iphone": {
    "title": "Ein Video in ein Live Photo umwandeln",
    "description": "Erstelle auf iPhone oder iPad ein Live Photo aus einem Video. Wähle Ausschnitt, Titelbild und Ton und speichere es in Fotos.",
    "intro": "Wandle einen kurzen Videoausschnitt in ein Live Photo um. Du kannst ein Standbild als Titelbild wählen und den Ton behalten. Lege Bewegungsausschnitt und Titelbild fest und speichere das Ergebnis in Fotos.",
    "tips": [
      {
        "title": "Titelbild und Bewegung getrennt prüfen",
        "text": "Ein gutes Titelbild bedeutet nicht, dass der gesamte Bewegungsablauf passt. Prüfe nach dem Speichern Start, Ende, Ton und Titelbild. Verwende zum Teilen eine Methode, die Live Photos erhält."
      }
    ],
    "faq": [
      {
        "question": "Kann ich das Ergebnis als bewegtes Hintergrundbild verwenden?",
        "answer": "Ob sich ein Live Photo als bewegtes Sperrbildschirm-Hintergrundbild verwenden lässt, hängt vom iPhone und der iOS-Version ab. Prüfe nach dem Speichern die verfügbaren Optionen in den Hintergrundbild-Einstellungen."
      },
      {
        "question": "Was unterscheidet es von einem GIF?",
        "answer": "Format und Freigabemöglichkeiten unterscheiden sich. Ein Live Photo kann Ton enthalten; ein GIF ist ein animiertes Bild ohne Ton."
      }
    ],
    "steps": [
      {
        "title": "„Video in Live Photo“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Video in Live Photo“ (Video to Live Photo)."
      },
      {
        "title": "Quellvideo auswählen",
        "text": "Tippe unter „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files), um ein Video zu importieren. Das funktioniert auch bei leerer Download-Liste."
      },
      {
        "title": "Ausschnitt und Titelbild festlegen",
        "text": "Wähle nach dem Import unter „Clipbereich“ (Clip Range) die gewünschte Bewegung. Stelle dann unter „Abdeckrahmen“ (Cover Frame) das Titelbild ein. Das Beispiel verwendet 00:00–00:03.",
        "sections": [
          {
            "title": "Den Bewegungsabschnitt wählen",
            "text": "Die runden Griffe bestimmen Start und Ende; darüber steht die ausgewählte Dauer. Wähle zunächst einen kurzen Ausschnitt um die Hauptbewegung. Laut aktueller Seite erfordern mehr als 3 Sekunden VIP."
          },
          {
            "title": "Titelbild: das Standbild des Live Photos",
            "text": "Ziehe den Schieberegler unter „Abdeckrahmen“ und orientiere dich am Vorschaubild links und der Zeitangabe. Wähle ein Bild mit erkennbarem Motiv und natürlichem Ausdruck, möglichst ohne geschlossene Augen oder starke Bewegungsunschärfe. Titelbild und Bewegungsausschnitt sind getrennte Einstellungen."
          }
        ]
      },
      {
        "title": "Ton und Qualität wählen",
        "text": "Prüfe weiter unten „Sound“ und „Live Photo-Qualität“ (Live Photo Quality) und tippe auf „Start Verarbeitung“ (Start Processing). Im Beispiel bleibt der Ton erhalten und die Qualität steht auf „Ausgewogen“ (Balanced).",
        "sections": [
          {
            "title": "Ton entfernen oder behalten",
            "text": "„Sound entfernen“ (Remove Sound) entfernt den Ton, „Ton behalten“ (Keep Sound) erhält ihn. Wähle ohne Ton für eine rein visuelle Bewegung oder behalte ihn für die Atmosphäre der Aufnahme."
          },
          {
            "title": "Ausgewogen, HD* und Original*",
            "text": "Beginne bei Bedarf mit „Ausgewogen“. „HD“ und „Original“ sind als VIP markiert. Höhere Ausgabequalität kann keine Details ergänzen, die im Ausgangsvideo fehlen."
          }
        ]
      },
      {
        "title": "Das Live Photo in Fotos prüfen",
        "text": "Warte auf „Live Photo in Fotos gesichert“ (Live Photo saved to Photos) und tippe auf „OK“. Halte das Live Photo in der Fotos-App gedrückt, um Bewegung, Titelbild und Ton zu prüfen.",
        "sections": []
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Das Beispiel verwendet 3 Sekunden und „Ausgewogen“. Die App meldete erfolgreiches Speichern; die Wiedergabe durch langes Drücken in Fotos wurde nicht geprüft."
  },
  "transcode-video-iphone": {
    "title": "Videoformat ändern und Dateien verkleinern",
    "description": "Nutze auf iPhone oder iPad „Video transkodieren“, um das Format zu ändern oder die Datei zu verkleinern. Wähle Format, Auflösung und Qualität und prüfe den Export.",
    "intro": "Mit „Video transkodieren“ kannst du das Format ändern oder die Dateigröße senken. Wähle Format, Auflösung und Qualität und sieh dir das Ergebnis nach dem Export an.",
    "tips": [
      {
        "title": "Die Komprimierung überzeugt nicht",
        "text": "Bewahre das Original auf und vergleiche Qualität und Auflösung zuerst an einem kurzen Ausschnitt. Vermeide es, bereits komprimierte Ergebnisse wiederholt zu komprimieren."
      }
    ],
    "faq": [
      {
        "question": "Warum ist die Datei kaum kleiner geworden?",
        "answer": "Die Quelldatei war möglicherweise schon klein oder die Ausgabe erhält viel Bildqualität. Die fertige Größe hängt unter anderem von Dauer, Bildgröße, Codec und Bitrate ab."
      },
      {
        "question": "Wird das Bild mit 1080p schärfer?",
        "answer": "Das Hochskalieren einer niedrigen Auflösung erzeugt keine fehlenden Details. Beurteile das Ergebnis bei der tatsächlichen Wiedergabe."
      }
    ],
    "steps": [
      {
        "title": "„Video transkodieren“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Video transkodieren“ (Transcode Video)."
      },
      {
        "title": "Quellvideo auswählen",
        "text": "Tippe unter „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files), um ein Video zu importieren. Das funktioniert auch bei leerer Download-Liste."
      },
      {
        "title": "Format, Qualität und Auflösung festlegen",
        "text": "Prüfe nach dem Import „Ausgabeformat“ (Output Format), „Ausgabequalität“ (Output Quality) und „Auflösung“ (Resolution). Entscheide anschließend, ob der Ton erhalten bleiben soll.",
        "sections": [
          {
            "title": "Ausgabeformat: MP4, MOV und M4V",
            "text": "Hier wählst du den Dateicontainer. Für gewöhnliches Teilen kannst du mit MP4 beginnen. Verlangt die Zielsoftware MOV oder M4V, wähle das entsprechende Format. Dateiendung und der intern verwendete Codec sind verschiedene Dinge."
          },
          {
            "title": "Ausgabequalität: Details und Größe abwägen",
            "text": "„Hohe Qualität“ (High Quality) bewahrt eher die Bildqualität, „Standard“ ist ein Mittelweg und „Kleinere Größe“ (Smaller Size) zielt auf kleinere Dateien. Die tatsächliche Größe hängt auch vom Bildinhalt und anderen Parametern ab; der Name der Voreinstellung allein sagt sie nicht voraus."
          },
          {
            "title": "Auflösung und Ton",
            "text": "Zur Auswahl stehen „Original“, 720p, 480p und 1080p*. „Original“ behält die Quellgröße bei, hier 640×338. Unter „Sound“ kannst du „Ton behalten“ (Keep Sound) oder „Stummschalten“ (Mute) wählen. Weniger Auflösung kann die Datei verkleinern; mehr Auflösung stellt keine fehlenden Details wieder her."
          }
        ]
      },
      {
        "title": "Codec und Bitrate verstehen",
        "text": "Prüfe weiter unten „Codec“, „Bitrate“ und die Zusammenfassung am Seitenende. Sie muss deiner Auswahl entsprechen. Tippe dann auf „Start Verarbeitung“ (Start Processing).",
        "sections": [
          {
            "title": "Codec: H.264 und HEVC*",
            "text": "H.264 ist ein möglicher Ausgangspunkt. HEVC erfordert VIP und kann effizienter komprimieren; prüfe die Unterstützung auf dem Zielgerät oder in der Ziel-App. Ein MP4-Container kann verschiedene Codecs enthalten."
          },
          {
            "title": "Bitrate: Auto, Zielgröße* oder eigener Wert*",
            "text": "Bei „Auto“ wählt das Werkzeug die Bitrate. „Zielgröße“ (Target Size) öffnet die Einstellung einer gewünschten Dateigröße, „Benutzerdefinierte Bitrate“ (Custom Bitrate) die direkte Bitrateneingabe. Die letzten beiden Optionen erfordern VIP. Unter gleichen Bedingungen senkt eine kleinere Bitrate meist die Größe, kann aber sichtbare Kompressionsartefakte verursachen."
          },
          {
            "title": "VIP-Grenzen dieser Version",
            "text": "Laut Seite erfordern HEVC, 1080p, Original-HD, Zielgröße und eine eigene Bitrate VIP. Das Beispiel exportiert eine Quelle mit niedriger Auflösung unter „Original“, „Standard“, „Ton behalten“ und „Auto“."
          }
        ]
      },
      {
        "title": "Ergebnis prüfen, speichern oder weiterbearbeiten",
        "text": "Sieh dir das exportierte Video an und vergleiche Größe und Qualität mit dem Original. Achte besonders auf Textkanten, dunkle Bereiche und schnelle Bewegungen, bevor du es speicherst.",
        "sections": [
          {
            "title": "Ansehen und speichern",
            "text": "Spiele das Ergebnis ab und prüfe Bild, Dauer und Ton. Tippe dann auf „In Fotos speichern“ (Save to Photos). Beim ersten Mal musst du der App möglicherweise erlauben, Fotos und Videos hinzuzufügen. Prüfe nach der Erfolgsmeldung die Datei in Fotos."
          },
          {
            "title": "Die übrigen Tasten",
            "text": "„Verarbeitung fortsetzen“ (Keep Processing) öffnet die Werkzeugauswahl mit dem Ergebnis, „Datei teilen“ (Share File) öffnet die Freigabe und „Fertig“ (Done) schließt die Ergebnisseite. „Fertig“ speichert nicht in Fotos."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Mit „Original“, „Standard“, „Ton behalten“ und Bitrate „Auto“ wurde ein MP4/H.264-Video von etwa 6 Sekunden exportiert."
  },
  "trim-video-iphone": {
    "title": "Video auf dem iPhone zuschneiden und den richtigen Ausschnitt behalten",
    "description": "Kürze Videos auf iPhone oder iPad in Fotos oder ClipDock: So schneidest du gezielt Anfang, Ende oder einen Mittelteil zu, vermeidest abgeschnittene Sätze und speicherst den neuen Clip.",
    "intro": "Für einfache Kürzungen am Anfang oder Ende reicht oft schon die iPhone-Fotos-App. Sobald ein Video aber in der Dateien-App liegt, exakt auf einen Mittelteil begrenzt werden soll oder direkt in ein weiteres Werkzeug – etwa für GIF, Formatwechsel oder Rückwärtswiedergabe – wandern muss, sparst du mit „Video zuschneiden“ in ClipDock unnötige Zwischenspeicherungen.",
    "overview": {
      "title": "Vor dem Schnitt: Wann Fotos genügt und wann ClipDock praktischer ist",
      "sections": [
        {
          "title": "iPhone Fotos vs. ClipDock „Video zuschneiden“",
          "text": "In Apple Fotos öffnest du ein Video über „Bearbeiten“, ziehst die beiden Enden der Zeitleiste zusammen und wählst „Video als neuen Clip sichern“. ClipDock punktet dagegen, wenn deine Quelle in „Dateien“ liegt oder du den fertigen Ausschnitt anschließend ohne Umweg über die Mediathek weiterverarbeiten willst."
        },
        {
          "title": "Nur einen Mittelteil behalten vs. eine Stelle herausschneiden",
          "text": "„Segment auswählen“ behält genau einen zusammenhängenden Bereich zwischen linkem und rechtem Griff – zum Beispiel 00:10 bis 00:16 für einen 6-Sekunden-Clip aus der Mitte. Willst du stattdessen eine Pause oder einen Versprecher aus der Mitte entfernen und beide Außenteile behalten, exportiere erst den vorderen und dann den hinteren Abschnitt und füge beide danach zusammen.",
          "link": {
            "label": "Zwei getrennte Ausschnitte hintereinander zusammenfügen",
            "href": "/de/articles/join-videos-iphone/"
          }
        },
        {
          "title": "Zeitlicher Schnitt oder anderes Bildformat?",
          "text": "„Video zuschneiden“ kürzt ausschließlich die Laufzeit eines Clips; Bildränder oder das Seitenverhältnis bleiben unverändert. Wenn aus einem Querformat-Clip ein quadratisches 1:1- oder hochkantes 9:16-Video werden soll, nutze das Leinwand-Werkzeug.",
          "link": {
            "label": "Seitenverhältnis und Leinwand statt Laufzeit anpassen",
            "href": "/de/articles/resize-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Zeitdauer und Bildausschnitt nicht verwechseln",
        "text": "Hier legst du nur Start- und Endzeitpunkt fest. Möchtest du störende Ränder wegschneiden oder auf 9:16 beziehungsweise 1:1 wechseln, öffne stattdessen „Größe/Leinwand ändern“."
      }
    ],
    "faq": [
      {
        "question": "Wie schneide ich gezielt einen Abschnitt aus der Mitte heraus?",
        "answer": "Schiebe den linken Griff auf den ersten gewünschten Moment und den rechten auf den letzten – etwa auf 00:10 bis 00:16 für sechs Sekunden. Kontrolliere die berechnete Dauer direkt über den Griffen und spiele den Export vor dem Speichern ab, damit kein Wort am Rand fehlt."
      },
      {
        "question": "Warum öffnet „Gerade Aufteilung“ eine VIP-Seite?",
        "answer": "„Gerade Aufteilung“ zerlegt das gesamte Video automatisch in gleich lange Einzelteile und ist kostenpflichtigen VIP-Nutzern vorbehalten. Für einen einzelnen Ausschnitt bleibt „Segment auswählen“ kostenlos."
      }
    ],
    "steps": [
      {
        "title": "„Video zuschneiden“ in Verarbeitung öffnen",
        "text": "Öffne in ClipDock unten den Tab „Verarbeitung“ (Process) und tippe auf „Video zuschneiden“ (Trim Video). Der Schnitt läuft komplett offline auf deinem iPhone oder iPad; die Abbildungen zeigen die englische Oberfläche."
      },
      {
        "title": "Clip aus Fotos oder Dateien laden",
        "text": "Tippe unter „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files). Du kannst jede lokale Aufnahme direkt einlesen, auch wenn deine Download-Liste leer ist."
      },
      {
        "title": "Zuschneidemodus und genauen Zeitbereich einstellen",
        "text": "Stelle unter „Zuschneidemodus“ (Trim Mode) sicher, dass „Segment auswählen“ (Select Segment) aktiv ist, und ziehe die beiden Griffe im „Trimmbereich“ (Trim Range) an die gewünschten Stellen.",
        "sections": [
          {
            "title": "Segment auswählen: Start, Ende und Dauer prüfen",
            "text": "Der linke Griff setzt den Einstieg, der rechte das Ende; Startzeit, Endzeit und berechnete Länge stehen direkt darüber und werden unten als Exportbereich wiederholt. Im Beispiel bleibt mit 00:00–00:06 ein rund 6 Sekunden langer Einstieg erhalten."
          },
          {
            "title": "Originaldauer unter der Vorschau nicht missverstehen",
            "text": "Die Gesamtlänge unter dem Vorschaufenster gehört zum ungekürzten Quellvideo (im Beispiel rund 2 Minuten 26 Sekunden). Entscheidend für den Export ist allein der „Trimmbereich“ – prüfe das Vorschaubild an beiden Griffen, damit keine Bewegung und kein Satzende abgeschnitten wird."
          },
          {
            "title": "Gerade Aufteilung* für gleichmäßige Teile (VIP)",
            "text": "„Gerade Aufteilung“ (Even Split) teilt das vollständige Video automatisch in gleich lange Stücke für einen gemeinsamen Export und erfordert VIP. Für einzelne Highlights, Intros oder Mittelteile ist „Segment auswählen“ die richtige Wahl."
          }
        ]
      },
      {
        "title": "Schnitt prüfen, sichern oder direkt weiterbearbeiten",
        "text": "Tippe auf „Start Verarbeitung“ (Start Processing) und spiele den fertigen Ausschnitt sofort ab, um Einstieg und Schlusssekunde zu kontrollieren.",
        "sections": [
          {
            "title": "Als neuen Clip in Fotos speichern",
            "text": "Passt das Timing mit Bild und Ton, sichere die Datei über „In Fotos speichern“ (Save to Photos) – beim ersten Mal fragt iOS eventuell nach der Schreibberechtigung. Dein Originalvideo bleibt unverändert erhalten; der neue Ausschnitt erscheint separat in Fotos."
          },
          {
            "title": "Ohne Umweg weiterverarbeiten oder teilen",
            "text": "Mit „Verarbeitung fortsetzen“ (Keep Processing) schickst du den gekürzten Clip direkt weiter an „Video in GIF“, „Video umkehren“ oder „Größe/Leinwand ändern“. „Datei teilen“ (Share File) öffnet das iOS-Teilen-Menü; „Fertig“ (Done) schließt die Ansicht ohne Speicherung."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Über „Segment auswählen“ wurden die ersten 6 Sekunden einer Quelle von etwa 2 Minuten 26 Sekunden ausgeschnitten. „Gerade Aufteilung“ öffnete die VIP-Seite; ein geteilter Export wurde nicht ausgeführt."
  },
  "join-videos-iphone": {
    "title": "Mehrere Videos der Reihe nach zusammenfügen",
    "description": "Verbinde auf iPhone oder iPad mit „Videos zusammenfügen“ Reiseclips, Aufnahmen oder einzelne Erklärungen. Wähle zuerst das Anfangsvideo, füge weitere Clips hinzu und ordne sie an.",
    "intro": "Verbinde mit „Videos zusammenfügen“ Reiseclips, Aufnahmen oder einzelne Erklärungen. Wähle zuerst das Anfangsvideo, füge weitere Clips hinzu und passe ihre Reihenfolge an.",
    "tips": [
      {
        "title": "Was tun bei unterschiedlichen Formaten oder Ausrichtungen?",
        "text": "Auf der Zusammenfügen-Seite gibt es keine eigene Einstellung für Leinwand, Bildzuschnitt oder Ränder. Bereite die Quellen bei Bedarf zuerst mit „Größe/Leinwand ändern“ oder einem passenden Werkzeug vor. Füge sie anschließend zusammen und prüfe die Ausgabe."
      },
      {
        "title": "Auf der aktuellen Einstellungsseite bleiben",
        "text": "Der Zauberstab oben rechts öffnet „Schnellbearbeitung“ mit dem Hauptvideo. Wenn du darüber zu „Videos zusammenfügen“ zurückkehrst, kann die Liste angehängter Clips zurückgesetzt werden. Starte nach dem Sortieren direkt die Verarbeitung. Prüfe nach einem Werkzeugwechsel die Liste erneut."
      }
    ],
    "faq": [
      {
        "question": "Warum ergeben „2 Clips hinzugefügt“ insgesamt drei Clips?",
        "answer": "Die Zahl zählt nur angehängte Videos. Das Hauptvideo am Anfang plus zwei weitere Clips ergibt drei Clips."
      },
      {
        "question": "Kann ich einen angehängten Clip vor das Hauptvideo schieben?",
        "answer": "Die Pfeile ändern nur die Reihenfolge innerhalb der angehängten Liste. Beim ersten angehängten Clip ist der Aufwärtspfeil ausgegraut. Für einen anderen Anfang musst du das Hauptvideo neu wählen."
      },
      {
        "question": "Kann ich hier Übergänge, Hintergrundmusik oder Qualität einstellen?",
        "answer": "Diese Optionen gibt es auf der Zusammenfügen-Seite nicht. Hier siehst du das Hauptvideo, fügst Clips hinzu und ordnest sie an. Verwende für weitere Effekte die passenden Werkzeuge."
      },
      {
        "question": "Warum fehlt das Video nach „Fertig“ in Fotos?",
        "answer": "„Fertig“ schließt nur die Ergebnisseite. Tippe separat auf „In Fotos speichern“ und prüfe die Berechtigung und die Erfolgsmeldung."
      }
    ],
    "steps": [
      {
        "title": "Das Werkzeug zum Zusammenfügen öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Videos zusammenfügen“ (Stitch Videos)."
      },
      {
        "title": "Hauptvideo wählen und Vorschau prüfen",
        "text": "Öffne „Video auswählen“ (Select Video) und wähle über „Aus Fotos auswählen“ (Choose from Photos) den ersten Clip. Dieses Hauptvideo steht am Anfang des Ergebnisses. Prüfe die Quelle nach dem Öffnen der Einstellungen.",
        "sections": [
          {
            "title": "Vorschau, Dateiname und Zeitleiste",
            "text": "Tippe in der Bildmitte auf Abspielen. Darunter stehen Dateiname, Wiedergabeposition und Dauer des Hauptvideos. So prüfst du die richtige Fassung. Die Beispielquelle dauert 02:26; das ist noch nicht die Gesamtdauer des fertigen Videos."
          },
          {
            "title": "Was bedeutet 640×338?",
            "text": "Das ist die Bildgröße des aktuellen Hauptvideos in Pixeln. Es handelt sich um Quellinformationen, keine Einstellung der Ausgabegröße. Die Zusammenfügen-Seite bietet keine eigene Wahl von Auflösung, Bildrate oder Qualität."
          },
          {
            "title": "Warum zählt das Hauptvideo nicht als hinzugefügt?",
            "text": "Die Zahl erfasst nur Clips, die über „Video hinzufügen“ (Add Video) angehängt wurden. Das Hauptvideo darüber zählt nicht mit. 0 bedeutet, dass noch nichts angehängt wurde. Füge mindestens einen weiteren Clip hinzu, um mehrere Videos zu verbinden."
          }
        ]
      },
      {
        "title": "Weitere Clips hinzufügen",
        "text": "Tippe unter „Verarbeitungsoptionen“ (Processing Options) auf „Video hinzufügen“. Wähle im Dialog „Videos zum Zusammenfügen auswählen“ (Select Videos to Stitch) die Quelle. Das Beispiel nutzt erneut „Aus Fotos auswählen“.",
        "sections": [
          {
            "title": "Die drei Importquellen",
            "text": "„Aus Downloads auswählen“ (Choose from Downloads) öffnet Videos in ClipDock, „Aus Fotos auswählen“ deine Fotomediathek und „Aus Dateien auswählen“ (Choose from Files) den Dateiauswahldialog. Wähle passend zum Speicherort. Videos aus Fotos müssen für diesen Vorgang nicht erneut heruntergeladen werden."
          },
          {
            "title": "Mehrere Videos in Fotos auswählen",
            "text": "Tippe auf die Clips zum Anhängen; auf den Vorschaubildern erscheinen Auswahlzahlen. Bestätige mit dem blauen Haken oben rechts. Über „Video hinzufügen“ kannst du weitere Clips ergänzen. Prüfe danach die Anzahl, damit das Hauptvideo nicht versehentlich doppelt vorkommt."
          }
        ]
      },
      {
        "title": "Anzahl und Reihenfolge prüfen",
        "text": "Die Anzahl angehängter Clips enthält nicht das Hauptvideo: „2 Clips hinzugefügt“ (2 clips added) bedeutet insgesamt drei Clips. Die angehängte Liste beginnt mit „Clip 2“ und folgt von oben nach unten auf das Hauptvideo.",
        "sections": [
          {
            "title": "Angehängte Clips mit den Pfeilen sortieren",
            "text": "Verschiebe die angehängten Clips mit den Auf- und Abwärtspfeilen. Der erste kann nicht weiter nach oben, der letzte nicht weiter nach unten. Bei nur einem angehängten Clip sind beide Pfeile deaktiviert."
          },
          {
            "title": "Hauptvideo und angehängte Liste unterscheiden",
            "text": "Das Hauptvideo oben bleibt der Anfang und gehört nicht zur sortierbaren Liste. Für einen anderen Start kehre zurück, wähle ein neues Hauptvideo und füge die folgenden Clips erneut hinzu."
          },
          {
            "title": "Vorschaubilder, Dauer und Entfernen",
            "text": "Vorschaubild, Dateiname und Dauer helfen bei der Zuordnung. Der rote Papierkorb entfernt den jeweiligen angehängten Clip. Prüfe vor dem Start Reihenfolge, doppelte Quellen und Gesamtinhalt. Im Beispiel: Hauptvideo 02:26 → Clip 2 mit 05:11 → Clip 3 mit 04:10."
          }
        ]
      },
      {
        "title": "Zusammenfügen starten und Fortschritt prüfen",
        "text": "Prüfe die Clips und tippe auf „Start Verarbeitung“ (Start Processing). Der Dialog zeigt „Video wird verarbeitet“ (Processing video) und den Fortschritt in Prozent. Warte auf die Ergebnisseite, bevor du das Video prüfst.",
        "sections": [
          {
            "title": "Mitteilungen und Verarbeitung im Hintergrund",
            "text": "Bei längeren Vorgängen erscheint „Nach Abschluss benachrichtigen“ (Notify me when complete). Aktiviere die Option bei Bedarf und erteile die Mitteilungsberechtigung. Laut Dialog kannst du in den Hintergrund wechseln und die App versucht weiterzuarbeiten. Das garantiert keine unbegrenzte Hintergrundlaufzeit durch das System."
          },
          {
            "title": "Die Verarbeitung abbrechen",
            "text": "„Abbrechen“ (Cancel) unten beendet die aktuelle Aufgabe; es blendet nicht nur das Fenster aus. Lass den Vorgang weiterlaufen, wenn du das Ergebnis benötigst."
          }
        ]
      },
      {
        "title": "Das fertige Video ansehen und in Fotos speichern",
        "text": "Spiele das zusammengesetzte Video ab und prüfe die Reihenfolge. Die Eingabeliste zeigt ganze Sekunden. Für die Gesamtdauer ist deshalb die Ausgabedatei maßgeblich.",
        "sections": [
          {
            "title": "Vor dem Speichern kontrollieren",
            "text": "Prüfe bei der Wiedergabe besonders Anfang, Ende und die Übergänge zwischen Clips: Stimmen Reihenfolge, Seitenverhältnis und Ton? Im Beispiel sind die Stellen um 02:26 und 07:37 interessant. Sieh und höre dir das Ergebnis vollständig an, bevor du es behältst."
          },
          {
            "title": "In Fotos speichern",
            "text": "Tippe auf „In Fotos speichern“ (Save to Photos) und erlaube den Fotozugriff. Warte auf „In Fotos gespeichert“ (Saved to Photos) und prüfe das fertige Video anschließend in der Fotos-App."
          },
          {
            "title": "Weiterbearbeiten, teilen und schließen",
            "text": "„Verarbeitung fortsetzen“ (Keep Processing) führt zu weiteren Werkzeugen, „Datei teilen“ (Share File) zur Freigabe und „Fertig“ (Done) schließt die Ergebnisseite. Tippe zuerst auf „In Fotos speichern“, wenn das Ergebnis dort bleiben soll. „Fertig“ ist keine Speichertaste."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Drei Videos wurden zusammengefügt und die angehängten Clips umsortiert. Das als 11:46 angezeigte Ergebnis wurde abgespielt und die App meldete erfolgreiches Speichern. In dieser Version wurde die angehängte Liste nach der Rückkehr über „Schnellbearbeitung“ zurückgesetzt."
  },
  "interleave-videos-iphone": {
    "title": "Videoabschnitte abwechselnd zusammenfügen",
    "description": "Wechsle auf iPhone oder iPad mit „Interleave“ zwischen Abschnitten verschiedener Videos. Füge Quellen hinzu und wähle Aufteilung, Startreihenfolge und Tonübergänge.",
    "intro": "Mit „Interleave“ fügst du Abschnitte verschiedener Videos abwechselnd zusammen. Füge Quellen hinzu und wähle Aufteilung, Startreihenfolge und Tonübergänge.",
    "tips": [
      {
        "title": "Die Wechsel wirken ungleichmäßig",
        "text": "Der Modus für die Gesamtzahl der Segmente garantiert keine gleich langen Abschnitte aus jeder Quelle. A und B sind im Beispiel unterschiedlich lang; die Oberfläche zeigt entsprechend verschiedene Segmentdauern."
      }
    ],
    "faq": [
      {
        "question": "Was ist der Unterschied zu „Videos zusammenfügen“?",
        "answer": "„Videos zusammenfügen“ hängt vollständige Clips der Reihe nach an. „Interleave“ wechselt nach den gewählten Segmentregeln zwischen verschiedenen Quellen."
      },
      {
        "question": "Warum ist die Segmentzahl trotz Stern kostenlos nutzbar?",
        "answer": "Bis zu insgesamt 5 Segmente sind kostenlos. Beachte den gewählten Wert und die Rechtehinweise. Ein Stern am Steuerelement bedeutet nicht, dass jeder mögliche Wert VIP erfordert."
      }
    ],
    "steps": [
      {
        "title": "„Interleave“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Interleave“."
      },
      {
        "title": "Quellvideo auswählen",
        "text": "Tippe unter „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files), um ein Video zu importieren. Das funktioniert auch bei leerer Download-Liste."
      },
      {
        "title": "Videos A und B hinzufügen",
        "text": "Das Hauptvideo erscheint als „A Aktuelles Video“ (A Current Video). Tippe auf „Video hinzufügen“ (Add Video) und importiere B aus Downloads, Fotos oder Dateien. In Fotos bestätigst du deine Auswahl mit dem Haken oben rechts.",
        "sections": [
          {
            "title": "Hinzugefügte und gesamte Anzahl",
            "text": "„1 hinzugefügt, 2 Videos insgesamt“ (1 added, 2 videos total) bedeutet ein angehängtes Video und zwei Quellen insgesamt. A ist das Hauptvideo; das Schloss in der Liste ist nicht bedienbar. Angehängte Clips haben Sortier- oder Entfernen-Tasten, deren Verfügbarkeit von Position und Anzahl abhängt."
          },
          {
            "title": "Die Beispielquellen",
            "text": "A dauert etwa 6 Sekunden, B etwa 2 Minuten 26 Sekunden. Bei stark unterschiedlichen Längen können auch die zugeteilten Abschnitte stark abweichen. Für gleichmäßigere Wechsel lassen sich ähnlich lang zugeschnittene Quellen leichter prüfen."
          }
        ]
      },
      {
        "title": "Regeln für die abwechselnden Abschnitte festlegen",
        "text": "Das Beispiel verwendet „Segmente gesamt“ (Total Segments), „5 Segmente“ (5 segments), „Beginnen Sie mit A“ (Start with A) und die standardmäßige Audioüberblendung von 50 ms. Unten steht die konkrete Aufteilung.",
        "sections": [
          {
            "title": "Gesamtzahl oder feste Dauer*",
            "text": "„Segmente gesamt“ verteilt nach der Gesamtanzahl. Im Beispiel ergeben 5 Segmente drei A-Abschnitte von je etwa 2 Sekunden und zwei B-Abschnitte von je etwa 1 Minute 13 Sekunden, abwechselnd ausgegeben. „Feste Dauer“ (Fixed Duration) teilt nach einer festen Segmentlänge und erfordert VIP."
          },
          {
            "title": "Die Startquelle wählen",
            "text": "„Beginnen Sie mit A“ startet mit dem Hauptvideo, „Beginnen Sie mit B“ (Start with B) mit B. Lies nach einem Wechsel die Aufteilung unten erneut und prüfe, ob das gewünschte Material am Anfang steht."
          },
          {
            "title": "Tonübergänge durch Ein- und Ausblenden glätten",
            "text": "Die Standardüberblendung von etwa 50 ms mildert jeden Audioschnitt. Laut Seite sind zwei Videos, höchstens 5 Segmente und die Standardüberblendung kostenlos. Weitere Quellen, feste Dauer und eigene Überblendungswerte erfordern VIP."
          }
        ]
      },
      {
        "title": "Ergebnis prüfen, speichern oder weiterbearbeiten",
        "text": "Tippe auf „Start Verarbeitung“ (Start Processing) und prüfe die Übergänge bei der Wiedergabe. Kontrolliere Startquelle, Clipreihenfolge und Tonübergänge.",
        "sections": [
          {
            "title": "Ansehen und speichern",
            "text": "Spiele das Ergebnis ab und prüfe Bild, Dauer und Ton. Tippe dann auf „In Fotos speichern“ (Save to Photos). Beim ersten Mal musst du der App möglicherweise erlauben, Fotos und Videos hinzuzufügen. Prüfe nach der Erfolgsmeldung die Datei in Fotos."
          },
          {
            "title": "Die übrigen Tasten",
            "text": "„Verarbeitung fortsetzen“ (Keep Processing) öffnet die Werkzeugauswahl mit dem Ergebnis, „Datei teilen“ (Share File) öffnet die Freigabe und „Fertig“ (Done) schließt die Ergebnisseite. „Fertig“ speichert nicht in Fotos."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Das A/B-Beispiel verwendet insgesamt 5 Segmente, „Beginnen Sie mit A“ und 50 ms Standardüberblendung. Das Ergebnis wird als 02:31 angezeigt."
  },
  "segment-grid-video-iphone": {
    "title": "Ein Video als Segmentraster ausgeben",
    "description": "Teile auf iPhone oder iPad ein Video zeitlich auf und spiele die Abschnitte gleichzeitig in einem Raster ab. Wähle Zeilen und Spalten, Ton und Ausgabegröße.",
    "intro": "Teile ein Video in Zeitabschnitte, die gleichzeitig in einem Raster laufen. Wähle zuerst Zeilen und Spalten und lege dann Ton und Ausgabegröße fest.",
    "tips": [
      {
        "title": "Die einzelnen Kacheln sind schwer zu erkennen",
        "text": "Bei fester Ausgabegröße stehen pro Kachel weniger Pixel zur Verfügung, je mehr Kacheln es gibt. Reduziere Zeilen oder Spalten oder wähle eine passende Endgröße und vergleiche das Ergebnis."
      }
    ],
    "faq": [
      {
        "question": "Werden mehrere getrennte Videos in einem Raster kombiniert?",
        "answer": "Dieses Werkzeug verwendet verschiedene Zeitabschnitte eines einzelnen Videos. Es gibt keine Liste zum Anhängen weiterer Quellen wie bei „Videos zusammenfügen“."
      },
      {
        "question": "Warum ist standardmäßig kein Ton zu hören?",
        "answer": "Standardmäßig ist „Stummschalten“ ausgewählt, damit sich die Tonspuren nicht überlagern. Bei Bedarf kannst du „Erstes Segment-Audio“ wählen."
      }
    ],
    "steps": [
      {
        "title": "„Segmentraster“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Segmentraster“ (Segment Grid)."
      },
      {
        "title": "Quellvideo auswählen",
        "text": "Tippe unter „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files), um ein Video zu importieren. Das funktioniert auch bei leerer Download-Liste."
      },
      {
        "title": "Zeilen, Spalten und Ton festlegen",
        "text": "Importiere ein Video und prüfe „Spalten“ (Columns), „Zeilen“ (Rows) und „Sound“. Im Beispiel sind 2 Spalten, 2 Zeilen und die standardmäßige Stummschaltung gewählt.",
        "sections": [
          {
            "title": "Zeilen × Spalten ergibt die Kachelzahl",
            "text": "2×2 ergibt vier Kacheln und teilt die Quelle in vier gleich lange Abschnitte. Da diese gleichzeitig laufen, ist das Ergebnis kürzer als das Original. Die angezeigte Dauer ist eine Schätzung; maßgeblich ist die Ausgabedatei."
          },
          {
            "title": "Stumm oder Ton des ersten Abschnitts",
            "text": "„Stummschalten“ (Mute) vermeidet standardmäßig überlappenden Ton. „Erstes Segment-Audio“ (First Segment Audio) verwendet den Ton des ersten Abschnitts. Prüfe, ob diese Tonspur für die gesamte Rasteransicht passt."
          },
          {
            "title": "Kostenlose Werte bei Optionen mit Stern",
            "text": "Beginne mit dem kostenlosen 2×2-Raster und „Originalvideogröße“ (Original Video Size). Ab 3 Zeilen oder 3 Spalten sowie für quadratische Ausgabe oder Originalgröße je Kachel ist VIP nötig."
          }
        ]
      },
      {
        "title": "Ausgabegröße wählen",
        "text": "Tippe auf „Exportgröße“ (Export Size), um die Größenliste zu öffnen. Diese Einstellung bestimmt die Pixelgröße des gesamten Ergebnisses, nicht einer einzelnen Kachel.",
        "sections": [
          {
            "title": "Originalgröße des Videos oder jeder Kachel",
            "text": "„Originalvideogröße“ beträgt im Beispiel 640×338; alle vier Kacheln teilen diese Leinwand. „Jede Kachel in Originalgröße behalten“ (Keep Each Tile Original Size) zeigt 1280×676* und erhält möglichst die ursprüngliche Pixelzahl je Kachel. Das kann Dateigröße und Verarbeitungszeit deutlich erhöhen und an Systemgrenzen stoßen."
          },
          {
            "title": "Querformat, Hochformat oder Quadrat",
            "text": "Die Liste bietet auch 1280×720, 1920×1080, 1080×1920 und 1080×1080*. Wähle passend zur Verwendung und prüfe nach dem Export, ob jede Kachel deutlich und vollständig sichtbar ist."
          }
        ]
      },
      {
        "title": "Ergebnis prüfen, speichern oder weiterbearbeiten",
        "text": "Tippe auf „Start Verarbeitung“ (Start Processing) und sieh dir das Raster an. Prüfe die Abschnitte in den einzelnen Kacheln sowie Ausgabegröße und Ton.",
        "sections": [
          {
            "title": "Ansehen und speichern",
            "text": "Spiele das Ergebnis ab und prüfe Bild, Dauer und Ton. Tippe dann auf „In Fotos speichern“ (Save to Photos). Beim ersten Mal musst du der App möglicherweise erlauben, Fotos und Videos hinzuzufügen. Prüfe nach der Erfolgsmeldung die Datei in Fotos."
          },
          {
            "title": "Die übrigen Tasten",
            "text": "„Verarbeitung fortsetzen“ (Keep Processing) öffnet die Werkzeugauswahl mit dem Ergebnis, „Datei teilen“ (Share File) öffnet die Freigabe und „Fertig“ (Done) schließt die Ergebnisseite. „Fertig“ speichert nicht in Fotos."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Exportiert wurde mit stummem Ton, 2×2 und „Originalvideogröße“. Bei etwa 6 Sekunden Ausgangsmaterial wurde die Dauer auf rund 2 Sekunden geschätzt, während die ganze Sekunden anzeigende Ergebnisbeschriftung etwa 1 Sekunde zeigte. Beide Angaben sind keine bildgenaue Messung."
  },
  "resize-video-iphone": {
    "title": "Video-Seitenverhältnis auf dem iPhone ändern (1:1, 9:16, 16:9)",
    "description": "Passe Videos auf iPhone oder iPad für Reels, Shorts, Feeds oder YouTube an. Vergleiche „Anpassen“ mit Rändern gegen „Füllausschnitt“ ohne Balken und wähle das passende Canvas-Verhältnis.",
    "intro": "Die iPhone-Fotos-App kann Videos nur enger beschneiden – dabei gehen bei Querformat-Clips in 9:16 oder 1:1 oft Gesichter oder Untertitel am Rand verloren. Mit „Größe/Leinwand ändern“ in ClipDock wählst du ein festes Seitenverhältnis und entscheidest gezielt, ob das komplette Bild mit Rändern erhalten bleibt („Anpassen“) oder die Leinwand randlos gefüllt wird („Füllausschnitt“).",
    "overview": {
      "title": "Vor dem Export: Bildverhältnis, Beschnitt und Auflösung richtig wählen",
      "sections": [
        {
          "title": "Was Apple Fotos nicht bietet: vollständiges Bild auf neuer Leinwand",
          "text": "Beim Zuschneiden in Fotos wird immer in das vorhandene Bild hineingezoomt. Möchtest du einen breiten 16:9-Clip komplett in einem 1:1-Quadrat oder 9:16-Hochformat zeigen, ohne links und rechts etwas wegzuschneiden, brauchst du ein Leinwand-Layout wie „Anpassen“."
        },
        {
          "title": "„Anpassen“ erhält alles – „Füllausschnitt“ füllt die ganze Fläche",
          "text": "„Anpassen“ (Fit) skaliert dein Video proportional in die neue Leinwand und füllt verbleibende Flächen mit dem Hintergrund – genau so zeigt das 6-Sekunden-Beispiel einen Querformat-Clip im 1:1-Format auf schwarzem Grund. „Füllausschnitt“ (Fill) vergrößert das Bild ohne Verzerrung bis zum Rand, schneidet bei abweichendem Format aber Seiten oder Oben/Unten ab."
        },
        {
          "title": "Seitenverhältnis ist nicht dasselbe wie Pixelauflösung",
          "text": "Werte wie 9:16, 16:9 oder 1:1 beschreiben nur das Verhältnis von Breite zu Höhe, keine Auflösung wie 1080p oder Dateigröße. Wenn du ein Video in erster Linie verkleinern, komprimieren oder in ein anderes Containerformat umwandeln möchtest, starte mit „Video transkodieren“.",
          "link": {
            "label": "Auflösung, Format oder Dateigröße per Transkodierung ändern",
            "href": "/de/articles/transcode-video-iphone/"
          }
        },
        {
          "title": "Liegt der Clip nur auf der Seite?",
          "text": "Ist eine Aufnahme um 90° gekippt, hilft ein neues Seitenverhältnis nicht – drehe zuerst die Ausrichtung des Videos und passe erst danach bei Bedarf die Leinwand an.",
          "link": {
            "label": "Seitliches oder kopfstehendes Video zuerst drehen",
            "href": "/de/articles/rotate-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Erst prüfen, ob Ränder abgeschnitten werden dürfen",
        "text": "Sobald Untertitel, App-Menüs oder Köpfe nah am Bildrand liegen, wähle zuerst „Anpassen“, damit nichts verloren geht. Nutzt du „Füllausschnitt“, spiele die kritischen Stellen einmal komplett ab."
      }
    ],
    "faq": [
      {
        "question": "Wird mein Video beim Ändern des Seitenverhältnisses verzerrt oder gestreckt?",
        "answer": "Nein. Sowohl „Anpassen“ als auch „Füllausschnitt“ behalten die natürlichen Proportionen des Bildes bei: „Anpassen“ ergänzt Hintergrundflächen, „Füllausschnitt“ schneidet überstehende Ränder sauber ab. Kontrolliere bei VIP-Mehrfachlayouts vorab die Vorschau."
      },
      {
        "question": "Wie reduziere ich stattdessen die Pixelauflösung oder Dateigröße?",
        "answer": "„Größe/Leinwand ändern“ steuert Format und Bildausschnitt der Leinwand. Für feste Auflösungsstufen, Qualitätsstufen und Dateigrößen nutze „Video transkodieren“."
      }
    ],
    "steps": [
      {
        "title": "„Größe/Leinwand ändern“ in Verarbeitung öffnen",
        "text": "Wechsle in ClipDock unten zum Tab „Verarbeitung“ (Process) und wähle „Größe/Leinwand ändern“ (Resize / Canvas). Die Verarbeitung geschieht lokal auf deinem Gerät; die Screenshots stammen aus der englischen Oberfläche."
      },
      {
        "title": "Video aus Fotos oder Dateien importieren",
        "text": "Wähle über „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files) den gewünschten Clip aus. Das ist auch praktisch, um unterschiedlich gefilmte Clips vor dem Zusammenfügen auf ein einheitliches Format zu bringen."
      },
      {
        "title": "Canvas-Verhältnis und Hintergrund abstimmen",
        "text": "Lege unter „Canvas-Verhältnis“ (Canvas Ratio) die Zielform fest und kontrolliere darunter „Layout“ und Hintergrundfarbe. Das Beispiel nutzt 1:1 mit „Anpassen“ (Fit) und schwarzem Hintergrund.",
        "sections": [
          {
            "title": "Original, 16:9, 9:16, 1:1, 4:3 und 3:4",
            "text": "„Original“ behält die Quelle bei. 9:16 eignet sich für Shorts, Reels und TikTok, 16:9 für klassisches Querformat und YouTube, 1:1 für quadratische Feeds, während 4:3 und 3:4 kompakte Zwischenformate abdecken."
          },
          {
            "title": "Hintergrundfarbe* bei „Anpassen“",
            "text": "#000000 steht für Schwarz und bildet die Standardfläche, sobald Motiv und Leinwand nicht deckungsgleich sind. Eigene Hintergrundfarben unter „Hintergrundfarbe*“ erfordern VIP."
          }
        ]
      },
      {
        "title": "Layout wählen und Export starten",
        "text": "Öffne „Layout“, wähle die gewünschte Einpassung aus, kontrolliere die Übersicht auf der Einstellungsseite und tippe auf „Start Verarbeitung“ (Start Processing).",
        "sections": [
          {
            "title": "Anpassen: gesamtes Bild ohne Randverlust",
            "text": "Das vollständige Videobild wird proportional in die gewählte Leinwand gesetzt; überstehende Bereiche zeigen die Hintergrundfarbe. Ideal für Bildschirmaufnahmen, Untertitel oder breite Aufnahmen, bei denen nichts weggeschnitten werden darf – so wie im 1:1-Beispiel."
          },
          {
            "title": "Füllausschnitt: randlos ohne schwarze Balken",
            "text": "Das Video wird proportional vergrößert, bis kein Hintergrund mehr sichtbar ist. Bei stark unterschiedlichem Verhältnis von Quelle und Leinwand fallen linke/rechte oder obere/untere Randbereiche weg – prüfe Gesichter und Einblendungen vor dem Export."
          },
          {
            "title": "Unschärfe- und Mehrfach-Layouts mit Stern*",
            "text": "„Unschärfe 1:1*“ (Blur 1:1*), „Doppelt 1:1*“ (Double 1:1*), „Symmetrische doppelte 1:1*“ (Symmetric Double 1:1*), „dreifache 1:1*“ (Triple 1:1*) und „dreifache Unschärfe 1:1*“ (Triple Blur 1:1*) füllen freie Flächen mit Weichzeichner oder doppelten Bildfeldern und setzen VIP voraus."
          }
        ]
      },
      {
        "title": "Form, Ränder und Ergebnis sichern",
        "text": "Spiele das gerenderte Video ab und achte besonders auf die äußeren Bildränder und Hintergrundbalken, bevor du es abspeicherst.",
        "sections": [
          {
            "title": "Ergebnis prüfen und in Fotos ablegen",
            "text": "Kontrolliere Seitenverhältnis, Ton und Beschnitt. Mit „In Fotos speichern“ (Save to Photos) landet der formatierte Clip als neue Datei in deiner Mediathek; dein Original bleibt unangetastet."
          },
          {
            "title": "Direkt weiterleiten oder teilen",
            "text": "Über „Verarbeitung fortsetzen“ (Keep Processing) schickst du das neue Format direkt an „Videos zusammenfügen“ oder „Video in GIF“. „Datei teilen“ (Share File) öffnet sofort das Teilen-Menü, während „Fertig“ (Done) ohne Speichern zur Übersicht zurückkehrt."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Exportiert wurde mit 1:1-Leinwand, „Anpassen“ und schwarzem Hintergrund. Ausgaben mit kostenpflichtiger Unschärfe oder mehreren Bildfeldern wurden nicht geprüft."
  },
  "rotate-video-iphone": {
    "title": "Video auf dem iPhone drehen (90° oder 180° korrigieren)",
    "description": "Steht eine iPhone-Aufnahme seitlich oder auf dem Kopf? So drehst du Videos mit ClipDock um 90° nach rechts, 90° nach links oder 180°, prüfst die Vorschau und speicherst sie dauerhaft.",
    "intro": "Wenn die Ausrichtungssperre beim Filmen aktiv war oder eine Halterung über Kopf hing, landet ein Video schnell um 90° gekippt oder kopfstehend auf dem iPhone. Mit „Video drehen“ in ClipDock richtest du Aufnahmen aus Fotos oder Dateien lokal auf dem Gerät richtig auf – inklusive Vorschau vor dem Speichern.",
    "overview": {
      "title": "Vor dem Drehen: Winkel wählen und Drehen nicht mit Spiegeln verwechseln",
      "sections": [
        {
          "title": "Drehen oder Spiegeln – woran erkennst du den Unterschied?",
          "text": "Wenn Personen, Horizont oder Schrift seitlich liegen oder auf dem Kopf stehen, musst du das Video drehen. Steht das Motiv zwar aufrecht, aber Schrift auf einem T-Shirt oder Schild läuft von rechts nach links (häufig bei der Frontkamera), hilft kein Drehen – dafür brauchst du „Video spiegeln“.",
          "link": {
            "label": "Stattdessen seitenverkehrte Selfies oder Schrift spiegeln",
            "href": "/de/articles/mirror-video-iphone/"
          }
        },
        {
          "title": "Welcher Winkel korrigiert welches Problem?",
          "text": "Eine Vierteldrehung (90° nach rechts oder links) tauscht Hoch- und Querformat und stellt seitliche Aufnahmen aufrecht. 180° dreht ein kopfstehendes Video um eine halbe Drehung, ohne Hoch- oder Querformat zu wechseln. Im getesteten Beispiel richtet „Um 90° nach rechts drehen“ einen rund 6 Sekunden langen Clip auf."
        },
        {
          "title": "Wann ein anschließender Formatwechsel sinnvoll ist",
          "text": "Nach einer 90°-Drehung ändert sich das Seitenverhältnis der Datei von Quer- zu Hochformat (oder umgekehrt). Möchtest du den gedrehten Clip danach fest in eine 16:9-, 9:16- oder 1:1-Leinwand einpassen, öffne im Anschluss „Größe/Leinwand ändern“.",
          "link": {
            "label": "Gedrehtes Video in eine feste 9:16- oder 1:1-Leinwand einpassen",
            "href": "/de/articles/resize-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Drehen hilft nicht bei spiegelverkehrtem Text",
        "text": "Eine 180°-Drehung stellt Schrift nur auf den Kopf, macht sie aber nicht lesbar, wenn sie horizontal gespiegelt ist. Nutze für seitenverkehrte Selfie-Aufnahmen „Video spiegeln“."
      }
    ],
    "faq": [
      {
        "question": "Welche Option korrigiert ein Video, das auf dem Kopf steht?",
        "answer": "Wähle „180“ unter „Rotation“ und kontrolliere in der Vorschau, ob Horizont, Personen und eventueller Text wieder richtig herum stehen."
      },
      {
        "question": "Ändert sich beim Drehen die Videolänge?",
        "answer": "Nein. Drehen verändert nur die räumliche Ausrichtung – der rund 6 Sekunden lange Beispielclip bleibt auch nach der 90°-Drehung etwa 6 Sekunden lang."
      }
    ],
    "steps": [
      {
        "title": "„Video drehen“ in Verarbeitung öffnen",
        "text": "Tippe in ClipDock unten auf „Verarbeitung“ (Process) und wähle „Video drehen“ (Rotate Video). Alle Änderungen werden direkt auf deinem iPhone oder iPad berechnet."
      },
      {
        "title": "Quellvideo aus Fotos oder Dateien wählen",
        "text": "Lade deine Aufnahme unter „Video auswählen“ (Select Video) über „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files). Gerade bei Clips aus der Dateien-App sparst du dir den Umweg über einen Import in Fotos."
      },
      {
        "title": "Drehwinkel festlegen und Vorschau prüfen",
        "text": "Wähle unter „Rotation“ die passende Richtung und kontrolliere direkt im Vorschaubild, ob das Motiv aufrecht steht. Das Beispiel nutzt „Um 90° nach rechts drehen“ (Rotate Right 90).",
        "sections": [
          {
            "title": "90° nach rechts, 180° oder 90° nach links",
            "text": "„Um 90° nach rechts drehen“ dreht eine Vierteldrehung im Uhrzeigersinn, „Nach links drehen 90“ (Rotate Left 90) eine Vierteldrehung gegen den Uhrzeigersinn – beides wechselt zwischen Hoch- und Querformat. „180“ dreht das Bild um eine halbe Umdrehung."
          },
          {
            "title": "Schwarze Balken im Vorschaubild richtig einordnen",
            "text": "Zeigt das breite Vorschaufenster bei einem nun hochkanten Clip seitliche schwarze Flächen, gehören diese nur zur Darstellung in der Vorschaukarte – sie werden nicht automatisch als Balken ins Video kodiert. Prüfe nach dem Export die tatsächlichen Abmessungen."
          }
        ]
      },
      {
        "title": "Ausrichtung kontrollieren und Video speichern",
        "text": "Tippe auf „Start Verarbeitung“ (Start Processing) und spiele die exportierte Datei kurz an, um sicherzugehen, dass Ausrichtung und Schrift passen.",
        "sections": [
          {
            "title": "Dauerhaft in Fotos sichern",
            "text": "Prüfe Bild, Laufzeit und Ton und sichere den Clip über „In Fotos speichern“ (Save to Photos). Erlaube beim ersten Mal den Mediathek-Zugriff; deine ursprüngliche Aufnahme bleibt erhalten."
          },
          {
            "title": "Weiterbearbeiten, teilen oder schließen",
            "text": "Mit „Verarbeitung fortsetzen“ (Keep Processing) schickst du das aufgerichtete Video sofort weiter an „Video zuschneiden“ oder „Größe/Leinwand ändern“. „Datei teilen“ (Share File) versendet die Datei direkt, während „Fertig“ (Done) die Ansicht ohne Speichern verlässt."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Ein etwa 6 Sekunden langer Clip wurde um 90° nach rechts gedreht. Vorschau und Export zeigen die geänderte Ausrichtung."
  },
  "mirror-video-iphone": {
    "title": "Video auf dem iPhone spiegeln: horizontal (H Flip) oder vertikal",
    "description": "Korrigiere spiegelverkehrte Frontkamera-Selfies oder erstelle Spiegeleffekte auf iPhone und iPad. Vergleiche Apple Fotos mit ClipDocks „H Flip“, „V Flip“ und 180°-Optionen.",
    "intro": "Selfies mit der Frontkamera oder gespiegelte Screen-Clips zeigen Logos, T-Shirts und Schilder oft seitenverkehrt. Für ein schnelles Links-Rechts-Spiegeln reicht bereits die iPhone-Fotos-App; mit ClipDock nutzt du zusätzlich vertikales Spiegeln („V Flip“), verarbeitest Dateien direkt aus der Dateien-App und übergibst den Clip ohne Zwischenspeichern an weitere Werkzeuge.",
    "overview": {
      "title": "Vor dem Spiegeln: Richtige Option wählen und Schrift kontrollieren",
      "sections": [
        {
          "title": "Wann die iPhone-Fotos-App reicht – und wann ClipDock besser passt",
          "text": "In Apple Fotos öffnest du ein Video unter „Bearbeiten“ → „Zuschneiden“ und tippst oben links auf das Spiegeln-Symbol, um links und rechts zu vertauschen. ClipDock lohnt sich, wenn du oben und unten tauschen („V Flip“), einen Clip aus „Dateien“ bearbeiten oder das Ergebnis direkt weiter schneiden möchtest."
        },
        {
          "title": "Warum Spiegeln das ganze Bild inklusive Schrift umdreht",
          "text": "„H Flip“ vertauscht die linke und rechte Bildhälfte – perfekt, um spiegelverkehrten Text aus Frontkamera-Aufnahmen lesbar zu machen. Andersherum wird bisher lesbarer Text inklusive eingebrannter Untertitel oder Wasserzeichen durch „H Flip“ spiegelverkehrt. Orientiere dich an einer Beschriftung oder einem Objekt am Rand."
        },
        {
          "title": "Liegt der Clip seitlich oder soll er rückwärts laufen?",
          "text": "Spiegeln ändert niemals die zeitliche Reihenfolge und richtet auch kein um 90° gekipptes Video auf. Liegt dein Clip auf der Seite, drehe ihn zuerst; soll eine Bewegung von hinten nach vorne abgespielt werden, nutze „Video umkehren“.",
          "link": {
            "label": "Stattdessen ein Video zeitlich rückwärts abspielen",
            "href": "/de/articles/reverse-video-iphone/"
          }
        },
        {
          "title": "Seitliches Bild erst drehen, nicht spiegeln",
          "text": "Stehen Personen oder Gebäude im Video quer, hilft weder „H Flip“ noch „V Flip“ – korrigiere in diesem Fall zuerst die Ausrichtung per Drehung.",
          "link": {
            "label": "Seitliches Video um 90° oder 180° drehen",
            "href": "/de/articles/rotate-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Eingebrannte Untertitel und Logos prüfen",
        "text": "Das Spiegeln erfasst jedes Detail im Videobild. Sind bereits Untertitel, Wasserzeichen oder Markenlogos im Video eingebettet, werden sie mitgespiegelt und dadurch rückwärts dargestellt."
      }
    ],
    "faq": [
      {
        "question": "Welche Option korrigiert spiegelverkehrte Frontkamera-Selfies?",
        "answer": "Wähle „H Flip“: Dadurch werden linke und rechte Seite vertauscht, sodass Schrift auf Schildern oder Kleidung wieder normal lesbar ist. Kontrolliere ein eindeutiges Detail am Bildrand in der Vorschau."
      },
      {
        "question": "Spielt ein gespiegeltes Video auch die Bewegung rückwärts ab?",
        "answer": "Nein. Spiegeln vertauscht nur die Seiten im Bild (räumlich). Für eine umgekehrte Wiedergabe in der Zeit verwende „Video umkehren“."
      }
    ],
    "steps": [
      {
        "title": "„Video spiegeln“ in Verarbeitung öffnen",
        "text": "Wechsle in ClipDock unten zum Tab „Verarbeitung“ (Process) und tippe auf „Video spiegeln“ (Mirror Video). Der Vorgang läuft komplett lokal auf dem iPhone oder iPad."
      },
      {
        "title": "Quellvideo aus Fotos oder Dateien laden",
        "text": "Importiere deinen Clip über „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files). Eigene Kameraaufnahmen lassen sich sofort auswählen, ohne dass vorher etwas heruntergeladen werden muss."
      },
      {
        "title": "Spiegelung in der Vorschau prüfen",
        "text": "Nach dem Laden zeigt „Spiegelmodus“ (Mirror Mode) direkt die aktive Einstellung – im Beispiel „H Flip“. Suche dir im Vorschaubild ein klares Merkmal oder Schrift am linken beziehungsweise rechten Rand, bevor du die Modusliste öffnest.",
        "sections": []
      },
      {
        "title": "Spiegelmodus wählen und von Symmetrie unterscheiden",
        "text": "Tippe auf „Spiegelmodus“ (Mirror Mode), um alle Optionen anzuzeigen, wähle den passenden Modus aus, kehre zurück und starte mit „Start Verarbeitung“ (Start Processing).",
        "sections": [
          {
            "title": "„H Flip“, „V Flip“ und „180“ im Vergleich",
            "text": "„H Flip“ tauscht links und rechts (ideal für Selfie-Videos), „V Flip“ tauscht oben und unten (z. B. für Wassereffekte), und „180“ dreht das ganze Bild um 180°. Prüfe anhand von Text im Bild, ob du „V Flip“ oder doch „180“ möchtest."
          },
          {
            "title": "Horizontale, vertikale und zentrale Symmetrie* (VIP)",
            "text": "Diese mit Stern markierten VIP-Modi spiegeln nicht das gesamte Originalbild um, sondern erzeugen geteilte Kaleidoskop- und Symmetrieeffekte. Kontrolliere die Wirkung direkt in der Vorschau."
          }
        ]
      },
      {
        "title": "Gespiegeltes Video kontrollieren und speichern",
        "text": "Spiele den Export ab und prüfe, ob Schriftzüge, Logos oder Blickrichtungen nun genau so sitzen wie gewünscht.",
        "sections": [
          {
            "title": "Als neues Video in Fotos sichern",
            "text": "Stimmen Bild, Ton und Dauer, tippe auf „In Fotos speichern“ (Save to Photos) und bestätige beim ersten Mal gegebenenfalls die Mediathek-Freigabe. Kontrolliere den neuen Clip anschließend in Fotos."
          },
          {
            "title": "Direkt weiterverarbeiten oder versenden",
            "text": "„Verarbeitung fortsetzen“ (Keep Processing) übernimmt den gespiegelten Clip direkt für „Video zuschneiden“ oder „Größe/Leinwand ändern“. Über „Datei teilen“ (Share File) teilst du sofort per Messenger oder AirDrop; „Fertig“ (Done) schließt die Ansicht ohne Speicherung."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. „H Flip“ wurde exportiert. Bei den kostenpflichtigen Symmetrieeffekten wurden nur die Optionen geprüft, nicht die Ausgabe."
  },
  "reverse-video-iphone": {
    "title": "Video auf dem iPhone rückwärts abspielen und speichern",
    "description": "Weder Apple Fotos noch iMovie für iOS bieten eine Rückwärts-Funktion. So drehst du ein Video auf dem iPhone lokal mit ClipDock um, wählst den Tonmodus und speicherst es in Fotos.",
    "intro": "Wer in der Apple Fotos-App oder in iMovie auf dem iPhone vergeblich nach „Rückwärts abspielen“ sucht, hat keinen Schalter übersehen: Beide Apple-Apps bieten diese Funktion auf iOS nicht an. Mit ClipDock kehrst du Videos direkt auf dem iPhone oder iPad um und entscheidest getrennt, ob der Ton stumm bleibt, vorwärts weiterläuft oder ebenfalls rückwärts abgespielt wird.",
    "overview": {
      "title": "So gelingt ein sauberes Rückwärts-Video beim ersten Versuch",
      "sections": [
        {
          "title": "Warum Fotos und iMovie auf dem iPhone nicht rückwärts exportieren",
          "text": "Apple Fotos kann Clips kürzen, drehen und horizontal spiegeln; iMovie kennt den Rückwärts-Effekt nur in der Mac-Version, nicht auf iPhone oder iPad. Da alle Einzelbilder vom Ende her neu kodiert werden müssen, brauchst du auf iOS ein eigenes Werkzeug."
        },
        {
          "title": "Wackelige Enden vor dem Umkehren wegschneiden",
          "text": "Beim Umkehren wird die allerletzte Sekunde der Originalaufnahme zum ersten Bild des neuen Videos. Senkst du am Ende das iPhone ab, startet dein Rückwärts-Clip genau mit diesem Verwackler. Schneide den Clip vorher auf die eigentliche 3-bis-10-Sekunden-Aktion zu – das spart außerdem Verarbeitungszeit.",
          "link": {
            "label": "Video vor dem Umkehren kurz zuschneiden",
            "href": "/de/articles/trim-video-iphone/"
          }
        },
        {
          "title": "Stummschalten, Originalton behalten oder umkehren?",
          "text": "„Stummschalten“ (im Beispiel unten praktisch getestet) ist meistens die beste Wahl, wenn du den Clip später in Reels oder TikTok mit Musik unterlegst – rückwärts abgespielte Sprache klingt fast immer unverständlich. „Audio behalten“ lässt Originalmusik oder Kommentar vorwärts weiterlaufen, während „Umgekehrtes Audio“ auch den Ton umdreht. Da im Beispiel stumm exportiert wurde, höre bei den beiden Tonmodi das Ergebnis vor dem Speichern kurz an."
        },
        {
          "title": "Umkehren ist nicht dasselbe wie Spiegeln oder Drehen",
          "text": "„Video umkehren“ ändert die Zeitrichtung: Im 6-Sekunden-Beispiel beginnt die Aufnahme ursprünglich am Meer und endet mit Personen im Freien – nach dem Umkehren startet sie im Freien und läuft zurück zum Meer. Steht das Bild nur seitlich oder seitenverkehrt, nutze stattdessen „Video spiegeln“ oder „Video drehen“.",
          "link": {
            "label": "Stattdessen ein Video horizontal spiegeln",
            "href": "/de/articles/mirror-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Das Rückwärts-Video beginnt mit einem Verwackler",
        "text": "Das ursprüngliche Ende wird beim Umkehren zum Startbild. Kürze mit „Video zuschneiden“ zuerst den Moment weg, in dem du die Aufnahme gestoppt hast, und kehre erst danach den sauberen Ausschnitt um."
      }
    ],
    "faq": [
      {
        "question": "Kann man ein Video direkt in der iPhone-Fotos-App rückwärts abspielen?",
        "answer": "Nein. Die Fotos-App kann Videos schneiden, drehen und spiegeln oder ein Live Photo als „Abpraller“ wiedergeben, exportiert aber kein normales Video komplett rückwärts."
      },
      {
        "question": "Warum hat mein rückwärts laufendes Video keinen Ton?",
        "answer": "Im Beispiel ist „Stummschalten“ aktiv, damit rückwärts abgespielte Sprache nicht störend klingt. Wähle vor „Start Verarbeitung“ stattdessen „Audio behalten“ oder „Umgekehrtes Audio“ und prüfe den Export beim Abspielen."
      }
    ],
    "steps": [
      {
        "title": "„Video umkehren“ in Verarbeitung öffnen",
        "text": "Öffne in ClipDock unten den Tab „Verarbeitung“ (Process) und tippe auf „Video umkehren“ (Reverse Video). Die Berechnung läuft offline direkt auf dem iPhone oder iPad; die Screenshots zeigen die englischen Beschriftungen."
      },
      {
        "title": "Clip aus Fotos oder Dateien auswählen",
        "text": "Tippe auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files) und lade dein Quellvideo. Eigene Kameraaufnahmen lassen sich direkt ohne vorherigen Download bearbeiten."
      },
      {
        "title": "Tonmodus wählen und Verarbeitung starten",
        "text": "Wähle unter „Sound“ zwischen „Stummschalten“ (Mute), „Audio behalten“ (Keep Audio) und „Umgekehrtes Audio“ (Reverse Audio) und tippe auf „Start Verarbeitung“ (Start Processing). Das Beispiel verwendet „Stummschalten“.",
        "sections": [
          {
            "title": "Wann „Stummschalten“ am saubersten wirkt",
            "text": "Ideal für rein visuelle Rückwärts-Effekte oder Clips, denen du später Musik hinzufügst. Rückwärts laufende Stimmen oder Windgeräusche wirken meist eher störend."
          },
          {
            "title": "Wann „Audio behalten“ oder „Umgekehrtes Audio“ passt",
            "text": "„Audio behalten“ belässt Sprache oder Musik in normaler Richtung, während das Bild zurückspult. „Umgekehrtes Audio“ dreht Geräusche wie Wasser oder Schritte für surreale Effekte mit um – kontrolliere das Ergebnis mit eingeschaltetem Ton."
          }
        ]
      },
      {
        "title": "Startbild prüfen und Rückwärts-Clip speichern",
        "text": "Spiele das Ergebnis ab und prüfe, ob der frühere Schlussmoment sauber am Anfang steht und die Bewegung flüssig rückwärts läuft.",
        "sections": [
          {
            "title": "Als neues Video in Fotos sichern",
            "text": "Tippe auf „In Fotos speichern“ (Save to Photos) und erlaube beim ersten Mal den Zugriff auf die Mediathek. Dein Originalvideo bleibt unverändert erhalten; der umgekehrte Clip wird als neue Datei abgelegt."
          },
          {
            "title": "Direkt weiterbearbeiten oder teilen",
            "text": "Über „Verarbeitung fortsetzen“ (Keep Processing) schickst du das Ergebnis ohne Zwischenspeichern direkt weiter an „Video zuschneiden“, „Video drehen“ oder „Video in GIF“. „Datei teilen“ (Share File) öffnet das iOS-Teilen-Menü; „Fertig“ (Done) schließt die Ansicht ohne zu speichern."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Nur „Stummschalten“ wurde praktisch geprüft; das Ergebnis beginnt am Ende des Originals. „Audio behalten“ und „Umgekehrtes Audio“ wurden nicht geprüft."
  },
  "change-video-speed-iphone": {
    "title": "Ein Video schneller oder langsamer abspielen",
    "description": "Ändere auf iPhone oder iPad mit „Änderung Geschwindigkeit“ das Videotempo. Wähle den Faktor und prüfe Dauer und Ton vor dem Speichern.",
    "intro": "Mit „Änderung Geschwindigkeit“ lässt du Videos schneller oder langsamer laufen. Wähle den Faktor und prüfe Dauer und Ton, bevor du speicherst.",
    "tips": [
      {
        "title": "Langsamer bedeutet nicht automatisch flüssiger",
        "text": "Zeitlupe kann eine niedrige Quellbildrate oder Bewegungsunschärfe deutlicher machen. Vergleiche zuerst kurze Ausschnitte; der Geschwindigkeitsfaktor allein sagt nichts über die Wirkung aus."
      }
    ],
    "faq": [
      {
        "question": "Wie verändert 2x die Dauer?",
        "answer": "Sie beträgt meist etwa die Hälfte des Originals. Maßgeblich ist die tatsächliche Ausgabedauer."
      },
      {
        "question": "Warum fehlt bei sehr hohem Tempo der Ton?",
        "answer": "Laut aktueller Parameterseite wird Audio oberhalb von 4x automatisch entfernt."
      }
    ],
    "steps": [
      {
        "title": "„Änderung Geschwindigkeit“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Änderung Geschwindigkeit“ (Change Speed), um das Tempo zu ändern."
      },
      {
        "title": "Quellvideo auswählen",
        "text": "Tippe unter „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files), um ein Video zu importieren. Das funktioniert auch bei leerer Download-Liste."
      },
      {
        "title": "Tempo und Tonhöhe einstellen",
        "text": "Ziehe den Regler „Geschwindigkeit“ (Speed). Prüfe den Faktor rechts und die geschätzte Ausgabedauer darunter (Estimated processed duration). Tippe dann auf „Start Verarbeitung“ (Start Processing).",
        "sections": [
          {
            "title": "Geschwindigkeitsfaktor und Dauer",
            "text": "1x entspricht dem Originaltempo. Über 1 wird beschleunigt, unter 1 verlangsamt. Die Dauer ergibt sich ungefähr aus Originaldauer geteilt durch Faktor: 6 Sekunden ÷ 1,5 ≈ 4 Sekunden. Prüfe das tatsächliche Ergebnis."
          },
          {
            "title": "Die Tonhöhe beim Ändern des Tempos erhalten",
            "text": "Diese VIP-Option erhält die ursprüngliche Tonhöhe trotz geändertem Tempo. Ohne sie kann sich die Tonhöhe mit dem Tempo ändern. Höre bei Sprache oder Gesang besonders genau hin."
          },
          {
            "title": "Bereich und Ton bei hohem Tempo",
            "text": "Laut Seite sind 0,5x–2x kostenlos. Der erweiterte Bereich von 0,1x–32x und das Beibehalten der Tonhöhe erfordern VIP. Oberhalb von 4x wird Audio automatisch entfernt."
          }
        ]
      },
      {
        "title": "Ergebnis prüfen, speichern oder weiterbearbeiten",
        "text": "Prüfe Rhythmus, Dauer und Ton bei der Wiedergabe. Ist das Video zu schnell oder zu langsam, passe den Faktor an und exportiere erneut.",
        "sections": [
          {
            "title": "Ansehen und speichern",
            "text": "Spiele das Ergebnis ab und prüfe Bild, Dauer und Ton. Tippe dann auf „In Fotos speichern“ (Save to Photos). Beim ersten Mal musst du der App möglicherweise erlauben, Fotos und Videos hinzuzufügen. Prüfe nach der Erfolgsmeldung die Datei in Fotos."
          },
          {
            "title": "Die übrigen Tasten",
            "text": "„Verarbeitung fortsetzen“ (Keep Processing) öffnet die Werkzeugauswahl mit dem Ergebnis, „Datei teilen“ (Share File) öffnet die Freigabe und „Fertig“ (Done) schließt die Ergebnisseite. „Fertig“ speichert nicht in Fotos."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Das Beispiel verwendet 1,50x ohne „Pitch beibehalten“ und verkürzt einen Clip von etwa 6 auf etwa 4 Sekunden."
  },
  "edit-video-audio-iphone": {
    "title": "Videoton stummschalten oder Lautstärke anpassen",
    "description": "Nutze auf iPhone oder iPad „Audiobearbeitung“, um Videoton stummzuschalten, seine Lautstärke zu ändern oder ihn zu ersetzen. Wähle Modus und Parameter und höre den Export an.",
    "intro": "Mit „Audiobearbeitung“ kannst du Videoton stummschalten, seine Lautstärke ändern oder ihn ersetzen. Wähle den Modus, passe die Werte an und höre das Ergebnis an.",
    "tips": [
      {
        "title": "Der Ton ist verzerrt oder zu laut",
        "text": "Prüfe zunächst die Qualität des Originaltons und ändere die Lautstärke maßvoll. Verstärkung kann auch Rauschen verstärken. Bewahre das Original zum Vergleichen auf."
      }
    ],
    "faq": [
      {
        "question": "Entsteht eine Audiodatei?",
        "answer": "Dieses Werkzeug bearbeitet den Ton eines Videos; die Ausgabe bleibt ein Video. Nutze für eine separate Audiodatei „Audio extrahieren“."
      },
      {
        "question": "Wie prüfe ich den Lautstärkewert?",
        "answer": "Achte auf den Prozentwert neben dem Regler und in der Zusammenfassung des Exportverlaufs. Höre das Ergebnis anschließend an."
      }
    ],
    "steps": [
      {
        "title": "„Audiobearbeitung“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Audiobearbeitung“ (Audio Editing)."
      },
      {
        "title": "Quellvideo auswählen",
        "text": "Tippe unter „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files), um ein Video zu importieren. Das funktioniert auch bei leerer Download-Liste."
      },
      {
        "title": "Bearbeitungsmodus wählen",
        "text": "Wähle unter „Verarbeitungsmodus“ (Processing Mode) „Stummschalten“ (Mute), „Lautstärke“ (Volume) oder „Ersetzen*“ (Replace*). Bei „Lautstärke“ werden ein Regler und die Option zum Ein- und Ausblenden eingeblendet.",
        "sections": [
          {
            "title": "Stummschalten: den Ton entfernen",
            "text": "Wähle „Stummschalten“, wenn du nur das Bild benötigst. Spiele die Ausgabe ab und prüfe, ob der Ton tatsächlich entfernt wurde und nicht nur der Player vorübergehend stumm ist."
          },
          {
            "title": "Lautstärke: den Pegel anpassen",
            "text": "Ziehe den Lautstärkeregler und beobachte den Prozentwert. 100 % entspricht dem ursprünglichen Pegel. Verstärkung kann auch Rauschen erhöhen. Höre die Ausgabe vor dem Speichern an."
          },
          {
            "title": "Ersetzen* und Ein-/Ausblendung*",
            "text": "„Ersetzen“ tauscht die Audioquelle aus. „Ein-/Ausblendung“ (Fade In/Out) lässt den Ton ein- und ausblenden. Beide benötigen VIP. Wenn du Video und Audio separat wählen möchtest, nutze „Audio und Video zusammenführen“ (Merge Audio and Video)."
          }
        ]
      },
      {
        "title": "Ergebnis prüfen, speichern oder weiterbearbeiten",
        "text": "Höre das exportierte Video an und vergleiche es mit dem Original. Soll sich die Lautstärke ändern, prüfe vor dem Export, ob sich der Prozentwert tatsächlich geändert hat. 100 % behält den ursprünglichen Pegel bei.",
        "sections": [
          {
            "title": "Ansehen und speichern",
            "text": "Spiele das Ergebnis ab und prüfe Bild, Dauer und Ton. Tippe dann auf „In Fotos speichern“ (Save to Photos). Beim ersten Mal musst du der App möglicherweise erlauben, Fotos und Videos hinzuzufügen. Prüfe nach der Erfolgsmeldung die Datei in Fotos."
          },
          {
            "title": "Die übrigen Tasten",
            "text": "„Verarbeitung fortsetzen“ (Keep Processing) öffnet die Werkzeugauswahl mit dem Ergebnis, „Datei teilen“ (Share File) öffnet die Freigabe und „Fertig“ (Done) schließt die Ergebnisseite. „Fertig“ speichert nicht in Fotos."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Das Beispiel exportiert „Lautstärke“ mit 100 % und zeigt keine Wirkung eines geänderten Pegels. „Ersetzen“ und „Ein-/Ausblendung“ wurden nicht ausgeführt."
  },
  "add-watermark-video-iphone": {
    "title": "Ein Wasserzeichen aus Text hinzufügen",
    "description": "Füge mit ClipDock auf iPhone oder iPad ein Textwasserzeichen hinzu. Lege Text, Größe und Position fest und prüfe das Video vor dem Speichern.",
    "intro": "Füge mit „Wasserzeichen hinzufügen“ ein Textwasserzeichen ein. Gib den Text ein, wähle Größe und Position und sieh dir das Video vor dem Speichern in der Vorschau an.",
    "tips": [
      {
        "title": "Erst ansehen, dann speichern",
        "text": "Das Wasserzeichen sollte lesbar sein und wichtige Inhalte freilassen. Bewahre das Original auf, um später Text, Position oder Stil ändern und neu exportieren zu können."
      }
    ],
    "faq": [
      {
        "question": "Sind Bildwasserzeichen kostenlos?",
        "answer": "Bildwasserzeichen erfordern VIP."
      },
      {
        "question": "Wie verhindere ich, dass das Wasserzeichen wichtige Inhalte verdeckt?",
        "answer": "Prüfe mehrere Szenen in der Vorschau und achte auf Motiv und Untertitel. Verschiebe das Wasserzeichen in eine freie Ecke oder passe seine Größe an. Prüfe das exportierte Video vor dem Speichern."
      }
    ],
    "steps": [
      {
        "title": "„Wasserzeichen hinzufügen“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Wasserzeichen hinzufügen“ (Add Watermark)."
      },
      {
        "title": "Quellvideo auswählen",
        "text": "Tippe unter „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files), um ein Video zu importieren. Das funktioniert auch bei leerer Download-Liste."
      },
      {
        "title": "Text und Größe festlegen",
        "text": "Wähle unter „Wasserzeichentyp“ (Watermark Type) „Text“ und gib unter „Textinhalt“ (Text Content) deinen Text ein. Das Beispiel verwendet ClipDock Demo. In der Vorschau oben siehst du Position und ungefähre Wirkung.",
        "sections": [
          {
            "title": "Text oder Bild*",
            "text": "„Text“ erstellt ein Textwasserzeichen. „Bild“ (Image) öffnet die VIP-Funktion für ein Bildwasserzeichen."
          },
          {
            "title": "Schriftgröße",
            "text": "Rechts neben dem Regler steht die relative Größe, im Beispiel 100 %. Achte zugleich auf die Vorschau, damit Motiv, Untertitel und wichtige Bildinhalte frei bleiben."
          }
        ]
      },
      {
        "title": "Position und Aussehen anpassen",
        "text": "Prüfe weiter unten „Wasserzeichenposition“ (Watermark Position), Farben, Hintergrund, Kontur und „Deckkraft“ (Opacity). Optionen mit Stern erfordern VIP. Ein sichtbarer Standardwert bedeutet nicht, dass du ihn kostenlos ändern kannst.",
        "sections": [
          {
            "title": "Position des Wasserzeichens",
            "text": "Zur Auswahl stehen oben links, oben rechts, unten links, unten rechts und die Mitte. Das Beispiel nutzt unten rechts. Wähle eine Position, die Motiv und Untertitel freilässt, und prüfe Hoch- und Querformat getrennt."
          },
          {
            "title": "Farben, Hintergrund und Kontur",
            "text": "„Textfarbe“ (Text Color) bestimmt die Schriftfarbe, „Hintergrund anzeigen“ (Show Background) den Texthintergrund. „Textstrich“ (Text Stroke) und „Strichfarbe“ (Stroke Color) steuern die Kontur. Diese Optionen sind als VIP markiert. Prüfe einen ausreichenden Kontrast, besonders bei wechselnd hellen und dunklen Bildern."
          },
          {
            "title": "Die Sichtbarkeit des Wasserzeichens anpassen",
            "text": "Das Beispiel zeigt 75 %. Ein niedrigerer Wert bei „Deckkraft“ macht das Wasserzeichen blasser und möglicherweise schwerer lesbar. Dieser Parameter erfordert VIP."
          }
        ]
      },
      {
        "title": "Wasserzeichen im fertigen Video prüfen",
        "text": "Tippe auf „Start Verarbeitung“ (Start Processing) und sieh dir das Wasserzeichen im exportierten Video an. Prüfe Text, Position und Lesbarkeit vor verschiedenen Hintergründen.",
        "sections": [
          {
            "title": "Wirkung kontrollieren",
            "text": "Spiele das Ergebnis ab und prüfe Text, Lesbarkeit und Position des Wasserzeichens sowie mögliche Überlappungen mit Motiv oder Untertiteln."
          },
          {
            "title": "In Fotos speichern oder teilen",
            "text": "Tippe auf „In Fotos speichern“ (Save to Photos) und prüfe nach der Erfolgsmeldung die Datei in Fotos. „Datei teilen“ (Share File) öffnet die Freigabe."
          },
          {
            "title": "Weiterbearbeiten oder schließen",
            "text": "„Verarbeitung fortsetzen“ (Keep Processing) übergibt das Ergebnis an weitere Werkzeuge. „Fertig“ (Done) schließt die Ergebnisseite und speichert nicht in Fotos."
          }
        ]
      }
    ],
    "exampleNote": "Die Einstiegs- und Parameterbilder stammen aus einem iPhone-17-Pro-Max-Simulator, die Ergebnisbilder von einem echten iPhone. Die Parameter verwenden ClipDock Demo; das Ergebnis nutzt einen anderen Clip und Made by ClipDock. Im Beispiel wurde nur ein Textwasserzeichen konfiguriert. Änderungen kostenpflichtiger Stile wurden nicht geprüft."
  },
  "capture-video-frames-iphone": {
    "title": "Einzelbilder aus einem Video speichern",
    "description": "Speichere auf iPhone oder iPad mit „Videoaufnahme“ ein Videobild als Foto. Wähle einen klaren Moment, prüfe die Vorschau und speichere oder teile das Bild.",
    "intro": "Mit „Videoaufnahme“ speicherst du ein Einzelbild aus einem Video. Wähle einen klaren Moment, prüfe das Bild in der Vorschau und speichere oder teile es.",
    "tips": [
      {
        "title": "Das Bild ist unscharf",
        "text": "Wähle einen Moment mit weniger Bewegung und prüfe die Schärfe des Quellvideos. Ein Einzelbildexport kann ein bereits unscharfes Bild nicht reparieren."
      }
    ],
    "faq": [
      {
        "question": "Kann ich mehrere Bilder auf einmal exportieren?",
        "answer": "„Batch*“ exportiert mehrere Videobilder und erfordert VIP. Für ein einzelnes Bild verwende „Einzelne“."
      },
      {
        "question": "Was unterscheidet das von einem Bildschirmfoto?",
        "answer": "„Videoaufnahme“ exportiert ein Bild direkt aus dem Video; die Größe hängt von der Quelle ab. Ein Bildschirmfoto kann dagegen Player-Tasten und Systemoberfläche enthalten."
      }
    ],
    "steps": [
      {
        "title": "„Videoaufnahme“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Videoaufnahme“ (Video Capture), um Einzelbilder zu exportieren."
      },
      {
        "title": "Quellvideo auswählen",
        "text": "Tippe unter „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files), um ein Video zu importieren. Das funktioniert auch bei leerer Download-Liste."
      },
      {
        "title": "Modus und Zeitpunkt wählen",
        "text": "Wähle nach dem Import „Aufnahmemodus“ (Capture Mode) und über „Aufnahmezeit“ (Capture Time) den gewünschten Moment. Das Beispiel nutzt „Einzelne“ (Single), 00:00 und keinen Zeitstempel.",
        "sections": [
          {
            "title": "Einzelbild: den aktuellen Moment exportieren",
            "text": "Ziehe den Zeitregler und beobachte die Vorschau. Wähle ein klares Bild und tippe auf „Bild exportieren“ (Export Image). Exportiert wird das Videobild; App-Tasten und der abgebildete Telefonrahmen gehören nicht dazu."
          },
          {
            "title": "Batch*, Intelligent* und Kontaktabzug*",
            "text": "„Batch“, „Intelligent“ (Smart) und „Kontaktabzug“ (Sheet) öffnen Serienexport, intelligente Bildauswahl und eine große Bildübersicht. Diese Modi erfordern VIP. Öffne den jeweiligen Modus, um seine Einstellungen zu sehen."
          },
          {
            "title": "Zeitstempel hinzufügen",
            "text": "Die Option fügt eine Zeitmarkierung hinzu. Für eine reine Bilddarstellung kannst du sie deaktiviert lassen. Aktiviere sie, wenn der Quellzeitpunkt sichtbar sein soll, und prüfe Position und Lesbarkeit im Export."
          }
        ]
      },
      {
        "title": "Bild prüfen und speichern",
        "text": "Tippe auf „Bild exportieren“, um „Screenshot-Vorschau“ (Screenshot Preview) zu öffnen. Prüfe Bild, Abmessungen und Dateigröße. Nutze „In Fotos speichern“ (Save to Photos) oder „Datei teilen“ (Share File). „Fertig“ (Done) schließt die Vorschau.",
        "sections": [
          {
            "title": "Die Bildgröße kommt aus dem Video",
            "text": "Die Quelle im Beispiel hat 640×338 Pixel; die Ausgabe zeigt dieselbe Größe. Ein größerer Telefonbildschirm ergänzt keine Details im Quellvideo."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Der Modus „Einzelne“ exportierte ein JPEG mit 640×338 Pixeln. Einstellungen und Ausgaben von „Batch“, „Intelligent“ und „Kontaktabzug“ wurden nicht geprüft."
  },
  "extract-audio-iphone": {
    "title": "Die Tonspur eines Videos extrahieren",
    "description": "Speichere auf iPhone oder iPad mit „Audio extrahieren“ den Ton eines Videos separat. Wähle ein Video aus Fotos oder Dateien und speichere oder teile die Audiodatei.",
    "intro": "Mit „Audio extrahieren“ speicherst du Videoton separat. Wähle ein Video aus Fotos oder Dateien und speichere oder teile die extrahierte Audiodatei.",
    "tips": [
      {
        "title": "Was tun, wenn die Audiodatei stumm ist?",
        "text": "Spiele zuerst das Originalvideo ab und prüfe, ob der Player stummgeschaltet ist. Ohne Tonspur in der Quelle kann das Werkzeug keinen Ton wiederherstellen. Die Extraktion verbessert auch nicht automatisch die Klangqualität."
      },
      {
        "title": "Auch ohne Downloads fortfahren",
        "text": "„Keine heruntergeladenen Videos zur Verarbeitung verfügbar“ bedeutet nur, dass in ClipDock keine passenden Downloads liegen. Das Beispiel nutzt „Aus Fotos auswählen“, um direkt aus der Fotomediathek zu importieren."
      }
    ],
    "faq": [
      {
        "question": "Kann ich MP3 oder andere Formate wählen?",
        "answer": "Dieser Ablauf erzeugt direkt M4A und bietet kein Formatmenü. Eine MP3-Umwandlung wird hier nicht beschrieben."
      },
      {
        "question": "Warum finde ich das Ergebnis nicht in Fotos?",
        "answer": "Die Ausgabe ist eine Audiodatei, kein Video oder Foto. Öffne „Datei teilen“ und nutze etwa „In Dateien sichern“, um sie abzulegen."
      },
      {
        "question": "Kann ich den Ton direkt aus einem Freigabelink extrahieren?",
        "answer": "Diese Anleitung bearbeitet ein bereits vorhandenes Video aus Fotos. Hast du nur einen Freigabelink, lade zunächst das Video anhand der Plattformanleitung und extrahiere anschließend den Ton."
      }
    ],
    "steps": [
      {
        "title": "„Audio extrahieren“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Audio extrahieren“ (Extract Audio)."
      },
      {
        "title": "Video aus Fotos auswählen",
        "text": "Tippe auf der Seite „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) und wähle im Systemdialog das Video. Eine leere Download-Liste verhindert den Fotoimport nicht. Liegt das Video in der Dateien-App, verwende „Aus Dateien auswählen“ (Choose from Files)."
      },
      {
        "title": "Auf die Audioextraktion warten",
        "text": "Die Extraktion beginnt direkt nach der Videoauswahl, ohne zusätzliche Starttaste. Sobald „Verarbeitung abgeschlossen“ (Processing Complete) und die .m4a-Datei erscheinen, tippe zum Speichern oder Teilen auf „Datei teilen“ (Share File). „Fertig“ (Done) schließt den Hinweis."
      },
      {
        "title": "Freigabe und Speicheroptionen öffnen",
        "text": "Wähle im Dialog von „Datei teilen“ die Option „In Dateien sichern“ für eine Kopie oder eine andere App zum Teilen. Öffne die gespeicherte Audiodatei und prüfe Ton und Dauer."
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Nach der Auswahl wurde direkt M4A erzeugt, ohne Formatmenü. Die Bilder reichen bis zum Teilen-Dialog; abgeschlossenes Speichern in Dateien wird nicht gezeigt. Systemtasten können der Gerätesprache folgen."
  },
  "change-video-md5-iphone": {
    "title": "Das Werkzeug zum Ändern des Video-MD5 verwenden",
    "description": "Erstelle auf iPhone oder iPad mit „Ändern MD5“ eine bearbeitete Kopie deines Videos. Vergleiche bei Bedarf Original und Ausgabe mit einem Hash-Werkzeug, um die Änderung zu bestätigen.",
    "intro": "Mit „Ändern MD5“ erzeugst du eine bearbeitete Videokopie. Wenn du sicher sein musst, dass sich der MD5-Wert geändert hat, vergleiche Original und Ausgabe mit einem Hash-Werkzeug.",
    "tips": [
      {
        "title": "Den tatsächlichen Datei-Hash prüfen",
        "text": "Ein anderer Dateiname beweist keinen geänderten MD5-Wert. Wenn der Hash für deinen Zweck wichtig ist, berechne und vergleiche ihn für Eingabe und Ausgabe. Die Abschlussmeldung allein genügt nicht."
      }
    ],
    "faq": [
      {
        "question": "Verbessert das die Bildqualität oder verkleinert es die Datei?",
        "answer": "MD5 kennzeichnet den Inhalt einer Datei; der Wert misst weder die Videoqualität noch den Komprimierungseffekt. Verwende „Video transkodieren“, um die Dateigröße zu reduzieren."
      },
      {
        "question": "Ändert ein anderer Hash meine Nutzungsrechte am Video?",
        "answer": "Nein. Eine Änderung des Datei-Hashs verändert die Nutzungsrechte am Inhalt nicht."
      }
    ],
    "steps": [
      {
        "title": "„Ändern MD5“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Ändern MD5“ (Change MD5)."
      },
      {
        "title": "Video wählen und Verarbeitung abwarten",
        "text": "Wähle ein Video aus Fotos oder einer anderen verfügbaren Quelle. Die Verarbeitung startet direkt; eine separate Parameterseite gibt es nicht.",
        "sections": [
          {
            "title": "Kein frei wählbarer Ziel-Hash",
            "text": "Das Werkzeug bietet kein Eingabefeld für einen gewünschten MD5-Wert. Du kannst keinen beliebigen Ziel-Hash vorgeben."
          }
        ]
      },
      {
        "title": "Ergebnis prüfen, speichern oder weiterbearbeiten",
        "text": "Prüfe die neue Datei und speichere oder teile sie. Wenn du einen anderen MD5-Wert bestätigen musst, berechne und vergleiche die Hashes von Original und Ausgabe. Ein neuer Dateiname ersetzt diese Prüfung nicht.",
        "sections": [
          {
            "title": "Ansehen und speichern",
            "text": "Spiele das Ergebnis ab und prüfe Bild, Dauer und Ton. Tippe dann auf „In Fotos speichern“ (Save to Photos). Beim ersten Mal musst du der App möglicherweise erlauben, Fotos und Videos hinzuzufügen. Prüfe nach der Erfolgsmeldung die Datei in Fotos."
          },
          {
            "title": "Die übrigen Tasten",
            "text": "„Verarbeitung fortsetzen“ (Keep Processing) öffnet die Werkzeugauswahl mit dem Ergebnis, „Datei teilen“ (Share File) öffnet die Freigabe und „Fertig“ (Done) schließt die Ergebnisseite. „Fertig“ speichert nicht in Fotos."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Im Beispiel wurde _md5.mp4 erzeugt und die Ergebnisseite geöffnet. Die MD5-Werte von Eingabe und Ausgabe wurden nicht verglichen."
  },
  "merge-audio-video-iphone": {
    "title": "Audio und Video zusammenführen",
    "description": "Verbinde auf iPhone oder iPad mit „Audio und Video zusammenführen“ ein Video mit dem Ton einer anderen Datei. Wähle Video und Audioquelle und prüfe nach dem Export Klang und Synchronität.",
    "intro": "Mit „Audio und Video zusammenführen“ verbindest du ein Video mit dem Ton einer anderen Datei. Wähle zuerst das Video, dann die Audioquelle und prüfe nach dem Export Klang und Synchronität.",
    "tips": [
      {
        "title": "Bild und Ton sind versetzt oder das Ende passt nicht",
        "text": "Prüfe Länge und Startposition der Quellen. Diese Einstellungsseite bietet weder Zeitversatz noch Wiederholung. Bereite die Medien bei Bedarf zuerst vor und führe sie dann erneut zusammen."
      }
    ],
    "faq": [
      {
        "question": "Muss ich die Audiodatei vorher extrahieren?",
        "answer": "Nein. Über „Audio extrahieren aus Fotovideo“ kannst du direkt den Ton eines anderen Videos aus Fotos verwenden."
      },
      {
        "question": "Kann ich das Verhältnis zweier Tonspuren einstellen?",
        "answer": "Diese Seite bietet keine Mischverhältnisse oder Mehrspursteuerung. Bereite den Ton für einen Mix vorher separat vor."
      }
    ],
    "steps": [
      {
        "title": "„Audio und Video zusammenführen“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und öffne „Audio und Video zusammenführen“ (Merge Audio and Video)."
      },
      {
        "title": "Quellvideo auswählen",
        "text": "Tippe unter „Video auswählen“ (Select Video) auf „Aus Fotos auswählen“ (Choose from Photos) oder „Aus Dateien auswählen“ (Choose from Files), um ein Video zu importieren. Das funktioniert auch bei leerer Download-Liste."
      },
      {
        "title": "Zuerst die Bildquelle wählen",
        "text": "Importiere zuerst das Video, dessen Bild du behalten möchtest. Oben siehst du Vorschau, Abmessungen und Dauer. „Audioquelle“ (Audio Source) zeigt anfangs „Nicht ausgewählt“ (Not Selected), weil noch keine Tonquelle gewählt wurde.",
        "sections": [
          {
            "title": "Bild- und Tonquelle getrennt prüfen",
            "text": "Lege zuerst fest, welches Video das Bild liefert, und wähle dann den Ton. Eine sichtbare Videovorschau bedeutet nicht, dass die Audioquelle bereits festgelegt ist."
          }
        ]
      },
      {
        "title": "Audioquelle wählen",
        "text": "Tippe auf „Audioquelle“. Der Dialog bietet „Aus Dateien auswählen“ und „Audio extrahieren aus Fotovideo“ (Extract audio from Photos video).",
        "sections": [
          {
            "title": "Aus Dateien auswählen",
            "text": "Damit wählst du eine Audiodatei im Systemdialog. Bereite die gewünschte Datei vor und öffne ihren Speicherort."
          },
          {
            "title": "Ton aus einem Video in Fotos verwenden",
            "text": "Diese Option übernimmt den Ton aus einem Video der Fotomediathek. Im Beispiel wird sie gewählt und ein anderes Video ausgewählt. Eine separate Audiodatei muss vorher nicht manuell exportiert werden."
          }
        ]
      },
      {
        "title": "Quelle prüfen und zusammenführen",
        "text": "Nach der Rückkehr zeigt „Audioquelle“ den Dateinamen der gewählten Quelle. Prüfe ihn und tippe auf „Start Verarbeitung“ (Start Processing).",
        "sections": [
          {
            "title": "Keine zusätzlichen Mischeinstellungen auf dieser Seite",
            "text": "„Audioquelle“ legt den Toneingang fest. Es gibt hier keine separaten Regler für Mischverhältnis, Zeitversatz, Wiederholung oder Audiozuschnitt. Bereite die Medien bei Bedarf zuerst vor, führe sie zusammen und höre das Ergebnis an."
          }
        ]
      },
      {
        "title": "Ergebnis prüfen, speichern oder weiterbearbeiten",
        "text": "Spiele das Ergebnis vor dem Speichern ab. Prüfe Audioquelle, Synchronität am Anfang, Lautstärke und Ende, besonders bei unterschiedlich langen Quellen.",
        "sections": [
          {
            "title": "Ansehen und speichern",
            "text": "Spiele das Ergebnis ab und prüfe Bild, Dauer und Ton. Tippe dann auf „In Fotos speichern“ (Save to Photos). Beim ersten Mal musst du der App möglicherweise erlauben, Fotos und Videos hinzuzufügen. Prüfe nach der Erfolgsmeldung die Datei in Fotos."
          },
          {
            "title": "Die übrigen Tasten",
            "text": "„Verarbeitung fortsetzen“ (Keep Processing) öffnet die Werkzeugauswahl mit dem Ergebnis, „Datei teilen“ (Share File) öffnet die Freigabe und „Fertig“ (Done) schließt die Ergebnisseite. „Fertig“ speichert nicht in Fotos."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Der Ton wurde aus einem anderen Video in Fotos übernommen und ein etwa 6 Sekunden langes Video erzeugt. Die zusammengeführte Tonspur wurde noch nicht Abschnitt für Abschnitt angehört."
  }
};
