import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "video-to-gif-iphone": {
    "title": "Video auf dem iPhone in ein GIF umwandeln",
    "description": "Zwei GIFs aus derselben Szene mit 360 und 540 Pixeln Breite. Vergleiche die Dateigröße und stelle auf dem iPhone Länge, Bildrate und Breite ein.",
    "intro": "Für ein kleines GIF zählt vor allem, wie viele Bilder die Schleife enthält. Kürze den Clip bis zur eigentlichen Bewegung. Wähle dann die Breite und die Bildrate.",
    "overview": {
      "title": "Welche Einstellung spart Platz?",
      "sections": [
        {
          "title": "Länge",
          "text": "Bei 8 Bildern pro Sekunde spart jede gekürzte Sekunde acht Bilder. Schneide eine Pause am Anfang oder Ende zuerst weg."
        },
        {
          "title": "Breite und Bildrate",
          "text": "Beim größeren GIF ändern sich zwei Werte zugleich. Die Breite steigt von 360 auf 540 Pixel, die Bildrate von 8 auf 12 fps. Wenn du nur den Einfluss der Bildrate sehen willst, exportiere denselben Ausschnitt bei 360 Pixeln einmal mit 8 und einmal mit 12 fps."
        },
        {
          "title": "Größe der Datei",
          "text": "Die beiden Größen gelten für das Rad auf ruhigem Hintergrund. Ein Video mit vielen Details kann bei denselben Einstellungen eine deutlich größere Datei ergeben."
        }
      ]
    },
    "tips": [
      {
        "title": "Das GIF bewegt sich im Chat nicht",
        "text": "Öffne die gespeicherte Datei in „Fotos“. Läuft die Schleife dort, prüfe, ob der Messenger die Animation beim Senden in ein Standbild umwandelt."
      }
    ],
    "faq": [
      {
        "question": "Kann ein aus einem Video erstelltes GIF Ton enthalten?",
        "answer": "Nein. Das GIF-Format speichert grundsätzlich keine Audiospur. Wenn der Ton wichtig ist, exportiere stattdessen ein kurz geschnittenes Video oder ein Live Photo."
      },
      {
        "question": "Welche GIF-Einstellungen sind kostenlos und welche erfordern VIP?",
        "answer": "Mit „Benutzerdefiniert“ sind bis zu 10 Sekunden, 6, 8 oder 12 fps und Breiten von 240, 360 oder 540 Pixeln kostenlos. Für längere Ausschnitte, 15 oder 24 fps, 720 Pixel Breite und die Voreinstellungen „Klar“, „Glatt“ und „Lang“ brauchst du VIP."
      }
    ],
    "steps": [
      {
        "title": "„Video in GIF“ öffnen",
        "text": "Tippe in ClipDock unter „Verarbeitung“ auf „Video in GIF“ (Video to GIF)."
      },
      {
        "title": "Das Video laden",
        "text": "Wähle das Video aus „Fotos“ oder „Dateien“ aus."
      },
      {
        "title": "Den Ausschnitt festlegen",
        "text": "Wähle „Benutzerdefiniert“ und lege unter „Clipbereich“ Anfang und Ende fest. Im Screenshot dauert der Ausschnitt rund sechs Sekunden.",
        "sections": [
          {
            "title": "Die Länge prüfen",
            "text": "Achte auf die angezeigte Dauer. Enthält die Auswahl vor der Bewegung noch einen Moment Stillstand, kürze den Anfang."
          },
          {
            "title": "Den Übergang prüfen",
            "text": "Versuche, Anfang und Ende so zu wählen, dass das Motiv an beiden Stellen eine ähnliche Position hat. Dann fällt der Sprung beim Wiederholen weniger auf."
          }
        ]
      },
      {
        "title": "Bildrate und Breite einstellen",
        "text": "Probiere zunächst 8 fps und 360 Pixel. Prüfe die geschätzte Größe und tippe auf „Start Verarbeitung“.",
        "sections": [
          {
            "title": "Die Bewegung ruckelt",
            "text": "Erhöhe die Bildrate auf 12 fps und vergleiche denselben Ausschnitt."
          },
          {
            "title": "Schrift ist kaum lesbar",
            "text": "Probiere unter „Breite“ 540 Pixel. Bei Hochkantvideos begrenzt dieser Wert die längere Seite, also die Höhe. Prüfe die Schrift im fertigen GIF."
          },
          {
            "title": "Die Datei ist zu groß",
            "text": "Kürze den Ausschnitt oder reduziere die Breite. Prüfe nach dem Export die tatsächliche Dateigröße."
          }
        ]
      },
      {
        "title": "Das GIF speichern und die Schleife prüfen",
        "text": "Tippe auf „In Fotos speichern“ (Save to Photos). Öffne das GIF in der Fotos-App und lass es zweimal durchlaufen. Achte darauf, ob die Bewegung beim Übergang vom letzten zum ersten Bild stockt.",
        "sections": []
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt die deutschen Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Das Beispiel exportiert mit „Benutzerdefiniert“, 8 fps und 360 Pixel Breite ein GIF von etwa 6 Sekunden. Die konkreten Werte der kostenpflichtigen Voreinstellungen wurden nicht geprüft.",
    "example": {
      "kind": "gif",
      "title": "Sechs Sekunden als GIF im Vergleich",
      "note": "Beide Dateien stammen aus derselben Animation. Wir haben sie für den Vergleich mit Apple Image I/O erzeugt. Die kleinere enthält 48 Bilder, die größere 72. Tippe auf ein GIF, um es in Originalgröße zu öffnen. Die App-Bilder weiter unten zeigen einen anderen Clip."
    }
  },
  "video-to-live-photo-iphone": {
    "title": "Video auf dem iPhone in ein Live Photo umwandeln",
    "description": "So erstellst du aus einem Video ein Live Photo, wählst das Titelbild innerhalb des Ausschnitts und entscheidest, ob der Originalton erhalten bleibt.",
    "intro": "Bei einem Sprung kann das Titelbild den höchsten Punkt zeigen, während die Bewegung schon mit dem Anlauf beginnt. Wähle zuerst den Abschnitt für das Live Photo und dann ein scharfes Bild daraus.",
    "overview": {
      "title": "Welches Bild erscheint in Fotos?",
      "sections": [
        {
          "title": "Standbild mit Bewegung oder Endlosschleife?",
          "text": "Ein Live Photo zeigt in Fotos zunächst ein einzelnes Bild. Hältst du es gedrückt, spielt der kurze Ausschnitt auf Wunsch mit Ton. Soll die Bewegung als stumme Schleife laufen, eignet sich ein GIF.",
          "link": {
            "label": "Aus dem Video ein GIF machen",
            "href": "/de/articles/video-to-gif-iphone/"
          }
        },
        {
          "title": "Einen kurzen Moment auswählen",
          "text": "In ClipDock sind bis zu drei Sekunden mit der Qualität „Ausgewogen“ kostenlos. Auch bei einer langen Aufnahme kannst du den gewünschten Moment direkt im Werkzeug markieren. Willst du einen Abschnitt außerdem als Video behalten, speichere ihn separat.",
          "link": {
            "label": "Einen Abschnitt als Videoclip speichern",
            "href": "/de/articles/trim-video-iphone/"
          }
        },
        {
          "title": "Das Titelbild wählen",
          "text": "Der Regler für das Titelbild heißt in der App „Abdeckrahmen“ (Cover Frame). Du kannst ihn innerhalb des gewählten „Clipbereichs“ verschieben, ohne den Anfang zu ändern. Kürzt du den Bereich später, prüfe das Titelbild erneut."
        },
        {
          "title": "Die Bewegung beim Teilen erhalten",
          "text": "Öffne das gespeicherte Live Photo in Fotos und halte es gedrückt. Wenn es sich dort bewegt, beim Empfänger aber nur als Standbild erscheint, prüfe beim erneuten Teilen, ob „Live“ aktiviert ist."
        }
      ]
    },
    "tips": [
      {
        "title": "Das Titelbild ist scharf, aber die Bewegung beginnt zu spät",
        "text": "Ziehe den linken Griff im „Clipbereich“ etwas nach links. Bei einer Sprungaufnahme sollte auch der Moment zu sehen sein, in dem die Füße den Boden verlassen. Prüfe danach noch einmal das Titelbild."
      }
    ],
    "faq": [
      {
        "question": "Kann ich das Live Photo als bewegtes Hintergrundbild verwenden?",
        "answer": "Das Speichern in Fotos garantiert keine Animation auf dem Sperrbildschirm. Prüfe in der Vorschau unter „Einstellungen“ → „Hintergrundbild“, ob dein iPhone die Bewegung für dieses Live Photo anbietet."
      },
      {
        "question": "Brauche ich für ein Live Photo mit Ton VIP?",
        "answer": "Nein. „Ton behalten“ und „Sound entfernen“ sind beide kostenlos. Für Ausschnitte über drei Sekunden und für die Qualitätsstufen „HD“ oder „Original“ brauchst du VIP."
      }
    ],
    "steps": [
      {
        "title": "Das Werkzeug öffnen",
        "text": "Tippe unter „Verarbeitung“ auf „Video in Live Photo“. Die Umwandlung läuft komplett lokal auf deinem iPhone oder iPad."
      },
      {
        "title": "Die Aufnahme laden",
        "text": "Wähle über „Aus Fotos auswählen“ oder „Aus Dateien auswählen“ das Video mit der gewünschten Szene."
      },
      {
        "title": "Die Bewegung und das Titelbild festlegen",
        "text": "Im abgebildeten Video reicht die Auswahl von 00:00 bis 00:03. Du kannst auch eine Szene aus der Mitte deiner Aufnahme wählen.",
        "sections": [
          {
            "title": "Den Clipbereich eingrenzen",
            "text": "Ziehe die beiden Griffe an den Anfang und das Ende der Bewegung. Die Dauer findest du über der Zeitleiste."
          },
          {
            "title": "Das Titelbild prüfen",
            "text": "Bewege den Regler unter der Zeitleiste, bis das Motiv in der kleinen Vorschau scharf zu sehen ist. Bei einem Porträt lohnt es sich, auf die Augen zu achten."
          }
        ]
      },
      {
        "title": "Ton und Qualität wählen",
        "text": "Scrolle zu „Sound“ und „Live Photo-Qualität“. Wähle deine Einstellungen und tippe auf „Start Verarbeitung“.",
        "sections": [
          {
            "title": "Soll der Originalton bleiben?",
            "text": "Mit „Ton behalten“ bleibt etwa der Jubel nach dem Sprung zu hören. Für eine Aufnahme mit störenden Windgeräuschen wähle „Sound entfernen“."
          },
          {
            "title": "Die Einstellung im Beispiel",
            "text": "Die drei Sekunden werden mit „Ausgewogen“ (Balanced) und mit Ton gespeichert. Die beiden anderen Qualitätsstufen erkennst du am Stern."
          }
        ]
      },
      {
        "title": "Das Live Photo in Fotos öffnen",
        "text": "Warte auf „Live Photo in Fotos gesichert“ und tippe auf „OK“. Öffne das Bild in der Fotos-App und prüfe zuerst das Titelbild. Halte es dann gedrückt, um die Bewegung und gegebenenfalls den Ton zu prüfen.",
        "sections": []
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Das Beispiel verwendet 3 Sekunden und „Ausgewogen“. Die App meldete erfolgreiches Speichern; die Wiedergabe durch langes Drücken in Fotos wurde nicht geprüft."
  },
  "transcode-video-iphone": {
    "title": "Video auf dem iPhone umwandeln oder verkleinern",
    "description": "Ein Video ist zu groß oder lässt sich nicht öffnen? Wähle in ClipDock Format, Codec und Qualität und vergleiche die Dateigrößen im Exportverlauf.",
    "intro": "Wenn ein Upload am Größenlimit scheitert, probiere zuerst „Kleinere Größe“ und lass die Bitrate auf „Auto“. Kann der Empfänger die Datei nicht abspielen, prüfe, welches Format und welchen Codec seine App unterstützt.",
    "overview": {
      "title": "Was ändert die Dateigröße?",
      "sections": [
        {
          "title": "Das Format allein sagt wenig über die Größe aus",
          "text": "MP4, MOV und M4V sind Dateiformate. Wie die Videobilder komprimiert werden, bestimmt der Codec. Zwei MP4-Dateien können daher unterschiedlich groß sein und sich auf demselben Gerät unterschiedlich gut abspielen lassen."
        },
        {
          "title": "Bei kleinen Videos zuerst die Qualität ändern",
          "text": "Der Clip im Beispiel misst 640 × 338 Pixel. Er liegt schon unter der Grenze für 480p. Ein Wechsel von „Original“ auf 480p verkleinert das Bild hier also nicht. Willst du Platz sparen, ändere bei „Auto“ zunächst die Ausgabequalität."
        },
        {
          "title": "Was bedeutet „Zielgröße“?",
          "text": "ClipDock berechnet aus der gewünschten Dateigröße und der Laufzeit eine Bitrate und berücksichtigt dabei auch den Ton. Bei gleicher Zielgröße bleiben für jede Sekunde eines längeren Videos weniger Daten übrig. Die fertige Datei kann größer oder kleiner ausfallen. Lass bei einem festen Uploadlimit etwas Spielraum."
        },
        {
          "title": "Muss der ganze Clip mit?",
          "text": "Wenn du nur einen Teil der Aufnahme brauchst, schneide ihn vor dem Umwandeln aus. Dann kannst du die Qualität für die relevante Szene unter Umständen höher lassen.",
          "link": {
            "label": "Nur den gewünschten Abschnitt behalten",
            "href": "/de/articles/trim-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Zwei Einstellungen vergleichen",
        "text": "Exportiere denselben Ausschnitt einmal mit „Standard“ und einmal mit „Kleinere Größe“. Nimm beide Male das Original und lass alle anderen Einstellungen gleich. Vergleiche die Größen im „Exportverlauf“ und schau dir an derselben Stelle feine Schrift oder schnelle Bewegungen an."
      }
    ],
    "faq": [
      {
        "question": "Warum ist die neue Datei sogar größer?",
        "answer": "Ein stark komprimiertes Original kann mit weniger Daten pro Sekunde auskommen als die gewählte Einstellung. Prüfe die neue Dateigröße vor dem Versenden. Bei hochauflösenden Aufnahmen kannst du zusätzlich die Auflösung reduzieren."
      },
      {
        "question": "Wird ein unscharfes Video mit 1080p schärfer?",
        "answer": "Nein. Die Auflösungsstufen begrenzen die lange Bildseite. ClipDock vergrößert kleinere Vorlagen dabei nicht. Fehlende Details lassen sich so nicht zurückholen."
      }
    ],
    "steps": [
      {
        "title": "„Video transkodieren“ öffnen",
        "text": "Tippe in ClipDock unter „Verarbeitung“ auf „Video transkodieren“ (Transcode Video). Die Umwandlung läuft auf deinem Gerät."
      },
      {
        "title": "Das Original laden",
        "text": "Wähle die Aufnahme über „Aus Fotos auswählen“ oder „Aus Dateien auswählen“. Sieh dir die Pixelmaße unter der Vorschau an."
      },
      {
        "title": "Format, Qualität und Auflösung festlegen",
        "text": "Im Beispiel bleibt die Auflösung auf „Original“. Der Clip wird mit „Standard“ und „Ton behalten“ als MP4 exportiert.",
        "sections": [
          {
            "title": "Das passende Dateiformat",
            "text": "Wenn ein Schnittprogramm MOV oder M4V verlangt, wähle das entsprechende „Ausgabeformat“. Für den Austausch mit anderen Geräten ist MP4 mit H.264 ein guter Ausgangspunkt."
          },
          {
            "title": "Worauf kommt es im Bild an?",
            "text": "Bei einer Bildschirmaufnahme mit kleiner Schrift lohnt sich „Hohe Qualität“. Muss das Video vor allem in eine Nachricht passen, probiere „Kleinere Größe“. „Standard“ liegt dazwischen."
          },
          {
            "title": "Auflösung und Ton",
            "text": "Bei 720p begrenzt ClipDock die lange Bildseite auf 1280 Pixel, bei 480p auf 854 Pixel. Das Seitenverhältnis bleibt erhalten. Wähle unter „Sound“ entweder „Ton behalten“ oder „Stummschalten“."
          }
        ]
      },
      {
        "title": "Codec und Bitrate wählen",
        "text": "Scrolle zu „Codec“ und „Bitrate“. Prüfe die Zusammenfassung am unteren Rand und tippe auf „Start Verarbeitung“ (Start Processing).",
        "sections": [
          {
            "title": "H.264 oder HEVC",
            "text": "Wähle HEVC nur, wenn die App auf dem Zielgerät diesen Codec unterstützt. Andernfalls probiere H.264."
          },
          {
            "title": "Automatische oder eigene Bitrate",
            "text": "Mit „Auto“ übernimmt ClipDock die Einstellung. Über „Zielgröße“ gibst du die gewünschte Größe in MB vor. Bei „Benutzerdefinierte Bitrate“ stellst du die Datenrate für Bild und gegebenenfalls Ton getrennt ein."
          },
          {
            "title": "Wann ist VIP nötig?",
            "text": "H.264 mit „Auto“ und 720p oder 480p ist kostenlos. HEVC, 1080p, „Zielgröße“ und die eigene Bitrate erfordern VIP. Das gilt auch für „Original“, wenn die lange Bildseite über 1280 Pixel oder die kurze über 720 Pixel misst."
          }
        ]
      },
      {
        "title": "Das Ergebnis prüfen",
        "text": "Spiele den Export ab und achte auf die Details, die beim Empfänger erkennbar bleiben sollen. Prüfe bei einem Uploadlimit auch die Größe der fertigen Datei.",
        "sections": [
          {
            "title": "In Fotos speichern",
            "text": "Passen Schärfe, Laufzeit und Ton, tippe auf „In Fotos speichern“ (Save to Photos) und bestätige beim ersten Mal den Mediathek-Zugriff. Das Original bleibt erhalten."
          },
          {
            "title": "Die Datei teilen oder später wiederfinden",
            "text": "„Datei teilen“ öffnet das Teilen-Menü. Mit „Fertig“ schließt du die Vorschau. Den Export findest du in ClipDock im „Exportverlauf“ wieder."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Mit „Original“, „Standard“, „Ton behalten“ und Bitrate „Auto“ wurde ein MP4/H.264-Video von etwa 6 Sekunden exportiert."
  },
  "trim-video-iphone": {
    "title": "Video auf dem iPhone kürzen und einen Abschnitt behalten",
    "description": "So kürzt du eine Aufnahme am Anfang oder Ende, behältst nur die Mitte oder entfernst eine Pause und verbindest die beiden übrigen Teile.",
    "intro": "Um den Anfang oder das Ende zu kürzen, öffne das Video in „Fotos“ und ziehe die Griffe der Zeitleiste nach innen. Für einen Clip aus „Dateien“ kannst du den Schnitt direkt in ClipDock vornehmen.",
    "overview": {
      "title": "Welcher Teil soll bleiben?",
      "sections": [
        {
          "title": "Anfang oder Ende kürzen",
          "text": "In Fotos kannst du die Zeitleiste beim Bearbeiten von beiden Seiten her kürzen und das Video als neuen Clip sichern. Liegt die Aufnahme in „Dateien“, öffne sie in ClipDock über „Video zuschneiden“."
        },
        {
          "title": "Die Mitte behalten oder entfernen",
          "text": "Mit „Segment auswählen“ behältst du alles zwischen den Griffen. Soll genau diese Stelle entfallen, etwa ein Versprecher, speichere zuerst den Abschnitt davor. Öffne das Original erneut, speichere den Teil danach und füge beide Clips zusammen.",
          "link": {
            "label": "Die übrigen Teile zusammenfügen",
            "href": "/de/articles/join-videos-iphone/"
          }
        },
        {
          "title": "Den Bildrand ändern",
          "text": "„Video zuschneiden“ legt fest, wie lange der Clip läuft. Für einen anderen Bildausschnitt oder ein neues Seitenverhältnis öffne „Größe/Leinwand ändern“.",
          "link": {
            "label": "Das Bild in ein Quadrat oder Hochformat einpassen",
            "href": "/de/articles/resize-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Der letzte Satz klingt abgeschnitten",
        "text": "Spiele den Schluss mit Ton ab. Oft ist das Gesicht schon aus dem Bild, während noch die letzte Silbe zu hören ist. Ziehe den rechten Griff in diesem Fall ein Stück weiter nach rechts."
      }
    ],
    "faq": [
      {
        "question": "Wie behalte ich sechs Sekunden aus der Mitte?",
        "answer": "Setze den linken Griff beispielsweise auf 00:10 und den rechten auf 00:16. Die angezeigte Dauer sollte dann sechs Sekunden betragen."
      },
      {
        "question": "Was bedeutet „Gerade Aufteilung“?",
        "answer": "Du gibst die Anzahl der Teile vor. ClipDock teilt das gesamte Video in etwa gleich lange Abschnitte und exportiert jeden als eigene Datei. Dafür brauchst du VIP. Einen einzelnen Abschnitt kannst du mit „Segment auswählen“ kostenlos sichern."
      }
    ],
    "steps": [
      {
        "title": "„Video zuschneiden“ öffnen",
        "text": "Öffne in ClipDock „Verarbeitung“ → „Video zuschneiden“ (Trim Video). Der Schnitt läuft komplett offline auf deinem iPhone oder iPad."
      },
      {
        "title": "Die Aufnahme laden",
        "text": "Wähle den Clip über „Aus Fotos auswählen“ oder „Aus Dateien auswählen“."
      },
      {
        "title": "Start und Ende festlegen",
        "text": "Wähle unter „Zuschneidemodus“ die Option „Segment auswählen“ (Select Segment). Ziehe die Griffe im „Trimmbereich“ an die gewünschten Stellen.",
        "sections": [
          {
            "title": "Die ersten Sekunden behalten",
            "text": "Im Beispiel bleibt der linke Griff am Anfang. Der rechte steht bei 00:06. Damit beginnt der neue Clip wie das Original und endet nach sechs Sekunden."
          },
          {
            "title": "Warum steht unter der Vorschau noch 02:26?",
            "text": "Das ist die Länge der ganzen Aufnahme. Für den Export zählen Start, Ende und Dauer im „Trimmbereich“."
          },
          {
            "title": "Mehrere Dateien erstellen",
            "text": "Für gleich lange Teile wechselst du zu „Gerade Aufteilung“ (Even Split, VIP). Unter „Segmente“ legst du die Anzahl fest."
          }
        ]
      },
      {
        "title": "Den Schnitt prüfen und speichern",
        "text": "Tippe auf „Start Verarbeitung“. Höre dir besonders den ersten und letzten Satz des neuen Clips an.",
        "sections": [
          {
            "title": "Eine Kopie in Fotos sichern",
            "text": "Tippe auf „In Fotos speichern“ (Save to Photos). Beim ersten Mal fragt iOS eventuell nach der Schreibberechtigung. Fotos legt den Ausschnitt als neuen Clip ab."
          },
          {
            "title": "Den Ausschnitt weiterverwenden",
            "text": "Über „Verarbeitung fortsetzen“ kannst du den gekürzten Clip zum Beispiel in ein GIF umwandeln. Mit „Datei teilen“ öffnest du das Teilen-Menü."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Über „Segment auswählen“ wurden die ersten 6 Sekunden einer Quelle von etwa 2 Minuten 26 Sekunden ausgeschnitten. „Gerade Aufteilung“ öffnete die VIP-Seite; ein geteilter Export wurde nicht ausgeführt."
  },
  "join-videos-iphone": {
    "title": "Mehrere Videos auf dem iPhone zu einem Clip zusammenfügen",
    "description": "Der erste Clip bestimmt das Bildformat des fertigen Videos. So ordnest du die übrigen Aufnahmen in ClipDock an und prüfst die Übergänge vor dem Speichern.",
    "intro": "Wähle zuerst den Clip, mit dem dein Video beginnen soll. Er gibt auch das Bildformat vor. Die übrigen Clips kannst du später mit den Pfeilen umsortieren.",
    "overview": {
      "title": "Was legt der erste Clip fest?",
      "sections": [
        {
          "title": "Der Anfang bleibt an erster Stelle",
          "text": "Das zuerst gewählte Video ist dein Hauptvideo. Die Liste darunter beginnt mit „Clip 2“. Steht dort „2 Clips hinzugefügt“, besteht der Film aus drei Aufnahmen."
        },
        {
          "title": "Hochformat und Querformat kombinieren",
          "text": "Ist das Hauptvideo im Querformat, passt ClipDock einen hochkant gefilmten Clip mittig ein. Links und rechts bleibt dann Platz. Möchtest du den Bildausschnitt selbst bestimmen, bringe die Aufnahmen vorab auf dasselbe Seitenverhältnis.",
          "link": {
            "label": "Die Bildformate vor dem Zusammenfügen angleichen",
            "href": "/de/articles/resize-video-iphone/"
          }
        },
        {
          "title": "Eine Pause herausschneiden",
          "text": "Speichere den Abschnitt vor der Pause und den danach als zwei Clips. Wähle den ersten als Hauptvideo und hänge den zweiten an.",
          "link": {
            "label": "Zwei Abschnitte aus einer Aufnahme schneiden",
            "href": "/de/articles/trim-video-iphone/"
          }
        },
        {
          "title": "Wann lohnt sich die Schnellbearbeitung?",
          "text": "Der Zauberstab oben rechts öffnet die „Schnellbearbeitung“ für das Hauptvideo. Nimm Änderungen daran möglichst vor, bevor du weitere Aufnahmen hinzufügst. Im gezeigten Beispiel war die Liste nach der Rückkehr ins Werkzeug wieder leer."
        }
      ]
    },
    "tips": [
      {
        "title": "Die Laufzeiten im Beispiel",
        "text": "Die drei angezeigten Längen 02:26, 05:11 und 04:10 ergeben zusammen 11:47. Beim fertigen Video steht 11:46. Die Anzeigen allein erklären die Abweichung von einer Sekunde nicht."
      },
      {
        "title": "Nach einem Werkzeugwechsel",
        "text": "Kontrolliere vor dem Start noch einmal die Anzahl und die Reihenfolge der angehängten Clips."
      }
    ],
    "faq": [
      {
        "question": "Was bedeutet „0 Clips hinzugefügt“, obwohl ich ein Video sehe?",
        "answer": "Die Vorschau zeigt dein Hauptvideo. Der Zähler erfasst nur die weiteren Aufnahmen. Tippe auf „Video hinzufügen“, um den nächsten Clip auszuwählen."
      },
      {
        "question": "Kann ich „Clip 2“ ganz an den Anfang schieben?",
        "answer": "Nein. Der Aufwärtspfeil bei „Clip 2“ ist gesperrt. Soll dieser Clip am Anfang stehen, gehe zurück und wähle ihn als Hauptvideo."
      },
      {
        "question": "Kann ich die Clips überblenden oder Musik unterlegen?",
        "answer": "Das Werkzeug setzt die Clips mit einem direkten Schnitt hintereinander. Für Musik oder eine andere Tonspur kannst du das fertige Video separat bearbeiten."
      },
      {
        "question": "Warum fehlt der fertige Film in Fotos?",
        "answer": "„Fertig“ schließt die Vorschau. Öffne den Film im „Exportverlauf“ und wähle „In Fotos speichern“, wenn du eine Kopie in der Mediathek möchtest."
      }
    ],
    "steps": [
      {
        "title": "„Videos zusammenfügen“ öffnen",
        "text": "Tippe unter „Verarbeitung“ auf „Videos zusammenfügen“ (Stitch Videos). Die Zusammenführung erfolgt lokal auf deinem Gerät."
      },
      {
        "title": "Den ersten Clip auswählen",
        "text": "Tippe auf „Aus Fotos auswählen“ und öffne die Aufnahme für den Anfang.",
        "sections": [
          {
            "title": "Den Einstieg abspielen",
            "text": "Prüfe mit der Wiedergabetaste, ob der Film an der richtigen Stelle beginnt. Die angezeigte Dauer von 02:26 gehört hier zum ersten Clip."
          },
          {
            "title": "Das Bildformat prüfen",
            "text": "Im Beispiel hat das Hauptvideo 640 × 338 Pixel. Soll der Film hochkant sein, bereite den ersten Clip vor dem Zusammenfügen entsprechend vor."
          },
          {
            "title": "Den nächsten Clip vorbereiten",
            "text": "Prüfe, an welcher Stelle die zweite Aufnahme beginnt. Soll sie später einsetzen, kürze sie vorab."
          }
        ]
      },
      {
        "title": "Die weiteren Aufnahmen hinzufügen",
        "text": "Tippe auf „Video hinzufügen“ (Add Video). Im Menü „Videos zum Zusammenfügen auswählen“ legst du fest, woher die nächsten Clips kommen.",
        "sections": [
          {
            "title": "Den Speicherort wählen",
            "text": "Über „Aus Downloads auswählen“ greifst du auf die in ClipDock geladenen Videos zu. Eigene Aufnahmen findest du in „Fotos“ oder „Dateien“."
          },
          {
            "title": "Mehrere Videos aus Fotos übernehmen",
            "text": "Tippe die Aufnahmen nacheinander an und bestätige die Auswahl mit dem Haken oben rechts. Lass das Hauptvideo dabei aus, damit es nur einmal im Film vorkommt."
          }
        ]
      },
      {
        "title": "Die Reihenfolge festlegen",
        "text": "Lies die Liste von oben nach unten. Im Beispiel folgt auf das Hauptvideo der längere Clip mit 05:11, danach der kürzere mit 04:10.",
        "sections": [
          {
            "title": "Aufnahmen verschieben",
            "text": "Verschiebe eine Aufnahme mit dem Pfeil nach oben oder unten. Wenn du nur einen Clip angehängt hast, bleiben beide Pfeile inaktiv."
          },
          {
            "title": "Die erste Schnittstelle prüfen",
            "text": "„Clip 2“ folgt unmittelbar auf das Hauptvideo. Kontrolliere am Vorschaubild, ob die richtige Szene anschließt."
          },
          {
            "title": "Doppelte Einträge entfernen",
            "text": "Vergleiche bei ähnlichen Vorschaubildern Dateinamen und Laufzeiten. Tippe auf den Papierkorb, um den überzähligen Eintrag aus der Liste zu nehmen."
          }
        ]
      },
      {
        "title": "Den Film zusammenfügen",
        "text": "Tippe auf „Start Verarbeitung“ und warte, bis sich die Vorschau öffnet.",
        "sections": [
          {
            "title": "Bei längeren Filmen",
            "text": "Wenn die Option „Nach Abschluss benachrichtigen“ erscheint, kannst du sie einschalten. So erfährst du, wann der Export fertig ist."
          },
          {
            "title": "Den Vorgang stoppen",
            "text": "„Abbrechen“ beendet das Zusammenfügen. Lasse den Vorgang weiterlaufen, wenn du den fertigen Film noch speichern möchtest."
          }
        ]
      },
      {
        "title": "Die Übergänge anhören und den Film sichern",
        "text": "Spiele die letzten Sekunden jeder Szene bis in die nächste hinein ab.",
        "sections": [
          {
            "title": "Wo liegen die Schnitte?",
            "text": "Im Beispiel liegen die Übergänge ungefähr bei 02:26 und 07:37. Achte darauf, ob die Lautstärke springt und wie sich die Bildränder beim Wechsel der Szene verändern."
          },
          {
            "title": "In Fotos speichern",
            "text": "Tippe auf „In Fotos speichern“ (Save to Photos), bestätige beim ersten Mal die Fotoberechtigung und warte auf „In Fotos gespeichert“ (Saved to Photos)."
          },
          {
            "title": "Den Film weiterverwenden",
            "text": "Mit „Verarbeitung fortsetzen“ öffnest du den Film in einem weiteren Werkzeug. Über „Datei teilen“ kannst du ihn direkt verschicken."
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
    "title": "Seitenverhältnis eines Videos auf dem iPhone ändern",
    "description": "Wie passt ein breites Video in ein Quadrat oder ins Hochformat? Vergleiche „Anpassen“ und „Ausfüllen“ und prüfe, welche Bildränder sichtbar bleiben.",
    "intro": "Soll eine Aufnahme im Querformat als Hochkantvideo erscheinen? Wähle 9:16 für die Leinwand. Entscheide dann, ob du das gesamte Bild zeigen möchtest oder ob an den Seiten etwas wegfallen darf.",
    "overview": {
      "title": "Was passiert mit dem Bildrand?",
      "sections": [
        {
          "title": "Ein breites Video im Quadrat",
          "text": "Im Beispiel siehst du einen Querformatclip auf einer quadratischen Leinwand. Mit „Anpassen“ bleibt das ganze Bild sichtbar. Den freien Platz oben und unten füllt ClipDock hier mit Schwarz."
        },
        {
          "title": "Wenn das Bild bis zum Rand reichen soll",
          "text": "Mit „Ausfüllen“ würde ClipDock denselben Clip so weit vergrößern, dass er das Quadrat ausfüllt. Links und rechts fällt dabei ein Teil des Bildes weg. Bei 9:16 ist der sichtbare Ausschnitt noch schmaler."
        },
        {
          "title": "Form oder Dateigröße ändern?",
          "text": "1:1 bedeutet, dass Breite und Höhe gleich sind. Wie viele Pixel oder Megabyte die Datei hat, verrät das Verhältnis allein nicht. Zum Verkleinern gibt es in ClipDock ein eigenes Werkzeug.",
          "link": {
            "label": "Auflösung und Dateigröße ändern",
            "href": "/de/articles/transcode-video-iphone/"
          }
        },
        {
          "title": "Wenn das Motiv auf der Seite liegt",
          "text": "Drehe die Aufnahme zuerst, bis das Motiv aufrecht steht. Oft passt dann schon das Seitenverhältnis.",
          "link": {
            "label": "Ein Video um 90° oder 180° drehen",
            "href": "/de/articles/rotate-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Eine Person geht aus dem Bild",
        "text": "Spiele die Stelle ab, an der die Person dem Rand am nächsten kommt. Verschwindet sie bei „Ausfüllen“ aus dem Bild, wechsle zu „Anpassen“."
      }
    ],
    "faq": [
      {
        "question": "Wird mein Video dabei gestreckt?",
        "answer": "Nein. „Anpassen“ und „Ausfüllen“ skalieren Breite und Höhe im selben Verhältnis. Kreise bleiben also rund."
      },
      {
        "question": "Wo entstehen bei einem Hochkantvideo die Balken?",
        "answer": "Wenn du ein Hochkantvideo mit „Anpassen“ auf eine breite Leinwand setzt, bleibt links und rechts Platz. Oben und unten siehst du weiterhin das vollständige Bild."
      }
    ],
    "steps": [
      {
        "title": "„Größe/Leinwand ändern“ öffnen",
        "text": "Tippe unter „Verarbeitung“ auf „Größe/Leinwand ändern“ (Resize / Canvas). Die Verarbeitung geschieht lokal auf deinem Gerät."
      },
      {
        "title": "Den Clip laden",
        "text": "Tippe je nach Speicherort auf „Aus Fotos auswählen“ oder „Aus Dateien auswählen“."
      },
      {
        "title": "Das Seitenverhältnis einstellen",
        "text": "Tippe unter „Canvas-Verhältnis“ auf die gewünschte Form. Für das Quadrat im Beispiel wählst du 1:1.",
        "sections": [
          {
            "title": "Hochformat oder Querformat",
            "text": "9:16 und 3:4 sind Hochformate. Für Querformat eignen sich 16:9 und 4:3. „Original“ übernimmt das Seitenverhältnis der Aufnahme."
          },
          {
            "title": "Hintergrundfarbe",
            "text": "Bei „Anpassen“ füllt ClipDock freie Flächen standardmäßig mit Schwarz (#000000). Für eine eigene Farbe brauchst du VIP."
          }
        ]
      },
      {
        "title": "Das Layout wählen",
        "text": "Öffne „Layout“. Vergleiche die Wirkung in der Vorschau, bevor du auf „Start Verarbeitung“ tippst.",
        "sections": [
          {
            "title": "„Anpassen“ (Fit)",
            "text": "Wähle diese Option bei Bildschirmaufnahmen, wenn auch die Menüs am Rand lesbar bleiben sollen."
          },
          {
            "title": "„Ausfüllen“ (Fill)",
            "text": "Diese Option heißt in der Zusammenfassung „Füllausschnitt“. Prüfe beim Wechsel vom Hochformat ins Querformat vor allem, ob Köpfe und Untertitel vollständig zu sehen sind."
          },
          {
            "title": "Layouts mit Stern",
            "text": "Für einen unscharfen Hintergrund oder mehrere Bildfelder brauchst du VIP. Die Vorschau zeigt, wie die Flächen im gewählten Format angeordnet sind."
          }
        ]
      },
      {
        "title": "Die Ränder im fertigen Video prüfen",
        "text": "Spiele auch Stellen ab, an denen die Kamera schwenkt oder Text eingeblendet wird.",
        "sections": [
          {
            "title": "Eine Kopie speichern",
            "text": "Tippe auf „In Fotos speichern“, wenn der Ausschnitt über die ganze Laufzeit passt. Das Original bleibt erhalten."
          },
          {
            "title": "Weitere Clips vorbereiten",
            "text": "Willst du mehrere Videos zusammenfügen, kannst du die übrigen Aufnahmen vorab auf dasselbe Seitenverhältnis bringen."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Exportiert wurde mit 1:1-Leinwand, „Anpassen“ und schwarzem Hintergrund. Ausgaben mit kostenpflichtiger Unschärfe oder mehreren Bildfeldern wurden nicht geprüft."
  },
  "rotate-video-iphone": {
    "title": "Video auf dem iPhone um 90° oder 180° drehen",
    "description": "Liegt das Video auf der Seite oder steht es auf dem Kopf? So wählst du in ClipDock die Drehrichtung und prüfst sie am Horizont oder an einer Person im Bild.",
    "intro": "Zeigt der Kopf einer stehenden Person nach links, drehe das Video um 90° nach rechts. Zeigt er nach rechts, drehe es nach links. Steht das ganze Bild auf dem Kopf, wähle 180°.",
    "overview": {
      "title": "Woran erkenne ich die richtige Richtung?",
      "sections": [
        {
          "title": "Schrift als Orientierungshilfe",
          "text": "Suche ein Schild im Bild. Liegt die Schrift auf der Seite, kannst du sie mit einer Vierteldrehung aufrichten. Steht das Schild aufrecht und die Buchstaben sind seitenverkehrt, hilft eine Spiegelung.",
          "link": {
            "label": "Spiegelverkehrte Schrift korrigieren",
            "href": "/de/articles/mirror-video-iphone/"
          }
        },
        {
          "title": "Warum steht der Horizont im Beispiel senkrecht?",
          "text": "Die Bilder zeigen, was eine Drehung um 90° nach rechts bewirkt. Im Ergebnis liegt der Himmel rechts und das Meer links. Um genau diese Ansicht aufzurichten, müsstest du sie um 90° nach links drehen."
        },
        {
          "title": "Das neue Bildformat",
          "text": "Eine Vierteldrehung vertauscht Breite und Höhe. Soll die Aufnahme anschließend in ein Quadrat passen, öffne „Größe/Leinwand ändern“.",
          "link": {
            "label": "Die gedrehte Aufnahme in ein Quadrat einpassen",
            "href": "/de/articles/resize-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Nach dem Drehen steht das Bild auf dem Kopf",
        "text": "Öffne das Original erneut und wähle die entgegengesetzte Drehrichtung. Hat das Original den Himmel links, muss er sich bei der Drehung nach oben bewegen."
      }
    ],
    "faq": [
      {
        "question": "Welche Option hilft bei einem kopfstehenden Video?",
        "answer": "Wähle „180“ unter „Rotation“. Bei einer halben Drehung bleibt das Format erhalten."
      },
      {
        "question": "Ändert sich beim Drehen die Videolänge?",
        "answer": "Nein. Im Beispiel dauert der Clip vor und nach der Drehung rund sechs Sekunden."
      }
    ],
    "steps": [
      {
        "title": "„Video drehen“ öffnen",
        "text": "Tippe unter „Verarbeitung“ auf „Video drehen“ (Rotate Video). Alle Änderungen werden direkt auf deinem iPhone oder iPad berechnet."
      },
      {
        "title": "Die Aufnahme wählen",
        "text": "Wähle die Aufnahme aus „Fotos“ oder „Dateien“. Merke dir eine Stelle, an der die Kamera das Motiv von der Seite zeigt."
      },
      {
        "title": "Die Drehrichtung festlegen",
        "text": "Wähle unter „Rotation“ den Winkel. Im Bild ist „Um 90° nach rechts drehen“ (Rotate Right 90) gewählt.",
        "sections": [
          {
            "title": "Links oder rechts",
            "text": "„Um 90° nach rechts drehen“ dreht im Uhrzeigersinn. „Nach links drehen 90“ (Rotate Left 90) dreht gegen den Uhrzeigersinn."
          },
          {
            "title": "Schwarze Flächen in der Vorschau",
            "text": "Ein Hochkantvideo lässt im breiten Vorschaufenster Platz an den Seiten. Prüfe die fertige Datei im Hochformat, bevor du wegen dieser Flächen das Video beschneidest."
          }
        ]
      },
      {
        "title": "Das gedrehte Video speichern",
        "text": "Tippe auf „Start Verarbeitung“ und sieh dir eine Stelle mit einem deutlichen Horizont oder einem Gebäude an.",
        "sections": [
          {
            "title": "In Fotos sichern",
            "text": "Mit „In Fotos speichern“ legst du eine gedrehte Kopie an. Erlaube ClipDock bei der ersten Nachfrage, sie zur Mediathek hinzuzufügen."
          },
          {
            "title": "Einen weiteren Schnitt vornehmen",
            "text": "Wähle „Verarbeitung fortsetzen“, wenn du nach dem Drehen noch den Anfang kürzen möchtest."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Ein etwa 6 Sekunden langer Clip wurde um 90° nach rechts gedreht. Vorschau und Export zeigen die geänderte Ausrichtung."
  },
  "mirror-video-iphone": {
    "title": "Video auf dem iPhone horizontal oder vertikal spiegeln",
    "description": "Schrift im Selfie ist spiegelverkehrt? So tauschst du links und rechts mit „H Flip“ und erkennst, wann „V Flip“ oder eine Drehung besser passt.",
    "intro": "Wenn die Schrift auf einem T-Shirt im Selfie seitenverkehrt ist, wähle „H Flip“. Damit tauschst du links und rechts im ganzen Video. Schon lesbare Einblendungen werden dabei ebenfalls gespiegelt.",
    "overview": {
      "title": "Welcher Effekt passt zu deiner Aufnahme?",
      "sections": [
        {
          "title": "Links und rechts vertauschen",
          "text": "Für eine einfache horizontale Spiegelung kannst du in Fotos beim Bearbeiten das Spiegeln-Symbol unter „Zuschneiden“ wählen. Liegt die Aufnahme in „Dateien“, öffne sie in ClipDock mit „Video spiegeln“."
        },
        {
          "title": "Oben und unten vertauschen",
          "text": "„V Flip“ wirkt wie eine Spiegelung an einer Wasseroberfläche. Ein Gegenstand oben links erscheint danach unten links. Bei einer Drehung um 180° würde er unten rechts landen."
        },
        {
          "title": "Eine Bewegung umkehren",
          "text": "Bei „H Flip“ fliegt ein nach rechts geworfener Ball nach links. Soll er zurück in die Hand fliegen, brauchst du eine rückwärts laufende Aufnahme.",
          "link": {
            "label": "Ein Video rückwärts abspielen",
            "href": "/de/articles/reverse-video-iphone/"
          }
        },
        {
          "title": "Eine seitliche Aufnahme aufrichten",
          "text": "Liegt der Horizont senkrecht im Bild, wähle im Werkzeug „Video drehen“ eine Vierteldrehung nach links oder rechts.",
          "link": {
            "label": "Die richtige Drehrichtung finden",
            "href": "/de/articles/rotate-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Untertitel erst danach einfügen",
        "text": "Wenn du selbst Text einblenden möchtest, spiegele das Video zuerst. Bereits fest ins Bild eingefügte Schrift lässt sich beim Spiegeln nicht aussparen."
      }
    ],
    "faq": [
      {
        "question": "Woran erkenne ich, ob ein Selfie schon richtig herum ist?",
        "answer": "Suche im gespeicherten Video eine Aufschrift, etwa auf einem Buch. Kannst du sie lesen, ist für die Schrift keine horizontale Spiegelung nötig."
      },
      {
        "question": "Was tun, wenn nur eine Hälfte des Bildes zu sehen ist?",
        "answer": "Prüfe den „Spiegelmodus“. Ein Symmetrieeffekt kann dieselbe Bildhälfte zweimal zeigen. Wähle „H Flip“ oder „V Flip“, um das gesamte Bild zu spiegeln."
      }
    ],
    "steps": [
      {
        "title": "„Video spiegeln“ öffnen",
        "text": "Tippe in ClipDock unter „Verarbeitung“ auf „Video spiegeln“ (Mirror Video). Der Vorgang läuft komplett lokal auf dem iPhone oder iPad."
      },
      {
        "title": "Das Video auswählen",
        "text": "Öffne das ursprüngliche Selfie aus „Fotos“ oder „Dateien“. Bei einem bereits bearbeiteten Clip kann die Schrift schon richtig herum stehen."
      },
      {
        "title": "In der Vorschau einen Bezugspunkt suchen",
        "text": "Unter „Spiegelmodus“ steht im Beispiel „H Flip“. Gibt es im Video keine Schrift, merke dir, auf welcher Seite des Originals ein auffälliges Detail zu sehen ist.",
        "sections": []
      },
      {
        "title": "Den Spiegelmodus festlegen",
        "text": "Tippe auf „Spiegelmodus“, wähle den Effekt und prüfe die Vorschau. Tippe anschließend auf „Start Verarbeitung“.",
        "sections": [
          {
            "title": "Das ganze Bild spiegeln",
            "text": "„H Flip“ tauscht links und rechts, „V Flip“ oben und unten. „180“ kombiniert beide Spiegelungen und entspricht einer halben Drehung."
          },
          {
            "title": "Symmetrische Muster erzeugen",
            "text": "Die mit einem Stern markierten Effekte erfordern VIP. Bei „Side Sym“ etwa bleibt die linke Bildhälfte erhalten und erscheint gespiegelt auch rechts."
          }
        ]
      },
      {
        "title": "Das Ergebnis prüfen",
        "text": "Spiele den Clip ab. Sieh dir auch die Stellen an, an denen später noch Schrift ins Bild kommt.",
        "sections": [
          {
            "title": "Eine Kopie in Fotos sichern",
            "text": "Tippe auf „In Fotos speichern“ (Save to Photos) und bestätige beim ersten Mal gegebenenfalls die Mediathek-Freigabe."
          },
          {
            "title": "Den Clip weiterbearbeiten oder teilen",
            "text": "Wähle „Verarbeitung fortsetzen“, um die gespiegelte Aufnahme zuzuschneiden. Über „Datei teilen“ kannst du sie direkt verschicken."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. „H Flip“ wurde exportiert. Bei den kostenpflichtigen Symmetrieeffekten wurden nur die Optionen geprüft, nicht die Ausgabe."
  },
  "reverse-video-iphone": {
    "title": "Video auf dem iPhone rückwärts abspielen und speichern",
    "description": "Ein Clip vorwärts und rückwärts im Vergleich. So kehrst du ein Video auf dem iPhone um und entscheidest, was mit dem Ton passiert.",
    "intro": "Beim Rückwärtsvideo wird das letzte Bild zum ersten. Schneide deshalb zuerst das Ende ab, falls du beim Stoppen der Aufnahme die Kamera gesenkt hast. Öffne dann in ClipDock „Verarbeitung“ → „Video umkehren“.",
    "overview": {
      "title": "Was soll mit dem Ton passieren?",
      "sections": [
        {
          "title": "Sprache verständlich lassen",
          "text": "Mit „Audio behalten“ läuft der Ton vorwärts. Die Worte bleiben verständlich, passen aber nicht mehr zu den Lippenbewegungen."
        },
        {
          "title": "Geräusche umkehren",
          "text": "Mit „Umgekehrtes Audio“ laufen Bild und Ton rückwärts. Das fällt besonders bei kurzen Geräuschen wie einem Klatschen auf."
        },
        {
          "title": "Ohne Ton speichern",
          "text": "In den App-Bildern unten ist „Stummschalten“ gewählt. Das Ergebnis enthält dann keinen Ton."
        }
      ]
    },
    "tips": [
      {
        "title": "Der Clip beginnt mit einer Pause",
        "text": "Spiele die letzten Sekunden des Originals ab. Steht das Bild dort still, kürze die Aufnahme vor dem Umkehren bis zur letzten Bewegung."
      }
    ],
    "faq": [
      {
        "question": "Wie tausche ich nur links und rechts?",
        "answer": "Öffne „Video spiegeln“. Dabei bleibt die Reihenfolge der Bilder erhalten."
      },
      {
        "question": "Warum fehlt der Ton?",
        "answer": "Prüfe zuerst den Originalclip. Hat er Ton, exportiere erneut mit „Audio behalten“ oder „Umgekehrtes Audio“."
      }
    ],
    "steps": [
      {
        "title": "„Video umkehren“ öffnen",
        "text": "Tippe unten auf „Verarbeitung“ (Process) und wähle „Video umkehren“ (Reverse Video)."
      },
      {
        "title": "Den Clip auswählen",
        "text": "Tippe auf „Aus Fotos auswählen“ oder „Aus Dateien auswählen“, je nachdem, wo dein Video liegt."
      },
      {
        "title": "Den Ton einstellen",
        "text": "Wähle unter „Sound“ die passende Option und tippe auf „Start Verarbeitung“ (Start Processing).",
        "sections": [
          {
            "title": "Stummes Video",
            "text": "Wähle „Stummschalten“ (Mute), wenn du später eine neue Tonspur hinzufügen möchtest."
          },
          {
            "title": "Video mit Ton",
            "text": "Im englischen Menü heißt die normale Tonspur „Keep Audio“. Für Ton in umgekehrter Richtung wählst du „Reverse Audio“."
          }
        ]
      },
      {
        "title": "Den Anfang prüfen und speichern",
        "text": "Spiele das Ergebnis ab. Siehst du zuerst das Ende deiner Aufnahme? Höre auch kurz in den Clip hinein, falls du den Ton behalten hast.",
        "sections": [
          {
            "title": "In Fotos sichern",
            "text": "Tippe auf „In Fotos speichern“ und erlaube bei Bedarf den Zugriff."
          },
          {
            "title": "Eine weitere Änderung vornehmen",
            "text": "Mit „Verarbeitung fortsetzen“ kannst du etwa den neuen Anfang kürzen. „Datei teilen“ öffnet das Teilen-Menü."
          }
        ]
      }
    ],
    "exampleNote": "Die Screenshots stammen aus der englischen Oberfläche eines iPhone-17-Pro-Max-Simulators mit iOS 26.0; die Anleitung nennt deutsche Bedienelemente. Parameter und Grenzen beziehen sich auf diese Version. Nur „Stummschalten“ wurde praktisch geprüft; das Ergebnis beginnt am Ende des Originals. „Audio behalten“ und „Umgekehrtes Audio“ wurden nicht geprüft.",
    "example": {
      "kind": "wheel",
      "title": "In welche Richtung rollt das Rad?",
      "note": "Starte beide Clips nacheinander. Im Original rollt das Rad von 1 nach 5, in der zweiten Fassung von 5 nach 1. Für diesen Vergleich haben wir die 144 Bilder der sechs Sekunden langen Animation in umgekehrter Reihenfolge ausgegeben. Beide Beispiele sind stumm. Die Screenshots unten zeigen die Bearbeitung eines anderen Clips in ClipDock."
    }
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
    "title": "Tonspur aus einem iPhone-Video als M4A extrahieren",
    "description": "So speicherst du den Ton eines Videos mit ClipDock als M4A-Datei, wählst einen Ordner in „Dateien“ und hörst dir das Ergebnis an.",
    "intro": "Sobald du in „Audio extrahieren“ ein Video auswählst, beginnt der Export. Brauchst du nur einen bestimmten Satz, kürze zuerst das Video. Die fertige Tonspur speicherst du über „Datei teilen“ in einem Ordner deiner Wahl.",
    "overview": {
      "title": "Welchen Teil der Aufnahme brauchst du?",
      "sections": [
        {
          "title": "Den vollständigen Ton",
          "text": "Für ein ganzes Interview kannst du direkt die Originalaufnahme wählen. ClipDock übernimmt die Tonspur über die gesamte Laufzeit. Eine eigene Zeitleiste gibt es in diesem Werkzeug nicht."
        },
        {
          "title": "Eine M4A-Datei wiederfinden",
          "text": "Suche in „Dateien“ in dem Ordner, den du beim Teilen gewählt hast. Falls du die Vorschau vorher geschlossen hast, öffne den „Exportverlauf“ in ClipDock. Dort kannst du die Datei erneut teilen."
        },
        {
          "title": "Ein einzelnes Zitat",
          "text": "Speichere den gewünschten Abschnitt zuerst als kurzen Videoclip. Spiele Anfang und Ende ab, damit keine Silbe fehlt. Wähle dann diesen Clip in „Audio extrahieren“.",
          "link": {
            "label": "Ein Video auf den gewünschten Abschnitt kürzen",
            "href": "/de/articles/trim-video-iphone/"
          }
        },
        {
          "title": "Ton aus einem YouTube-Video",
          "text": "Wenn dir das Video gehört oder du es herunterladen und verwenden darfst, speichere es zuerst in ClipDock. Spiele es kurz ab und prüfe, ob der Ton zu hören ist.",
          "link": {
            "label": "Ein YouTube-Video herunterladen und den Ton prüfen",
            "href": "/de/articles/download-youtube-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Fehlende Tonspur oder stille Passage?",
        "text": "Enthält das Video gar keine Audiospur, meldet ClipDock das beim Export. Ist die M4A-Datei vorhanden, aber an einer Stelle stumm, höre dir denselben Abschnitt im Original an und prüfe die Wiedergabelautstärke."
      },
      {
        "title": "Die Download-Liste ist leer",
        "text": "„Keine heruntergeladenen Videos zur Verarbeitung verfügbar“ bezieht sich auf die Downloads in ClipDock. Eigene Aufnahmen kannst du weiterhin aus „Fotos“ oder „Dateien“ auswählen."
      }
    ],
    "faq": [
      {
        "question": "Kann ich beim Extrahieren zwischen MP3 und M4A wählen?",
        "answer": "Nein. Das Werkzeug erstellt eine M4A-Datei. Eine MP3-Ausgabe lässt sich hier nicht einstellen."
      },
      {
        "question": "Warum erscheint die extrahierte Audiodatei nicht in Apple Fotos?",
        "answer": "Fotos verwaltet Bilder und Videos. Für reine Audiodateien bietet ClipDock „Datei teilen“ an. Wähle dort „In Dateien sichern“."
      },
      {
        "question": "Kann ich einen Videolink direkt einfügen?",
        "answer": "„Audio extrahieren“ braucht eine Videodatei. Wenn du nur einen Link hast, lade das Video zuerst mit Erlaubnis herunter."
      }
    ],
    "steps": [
      {
        "title": "„Audio extrahieren“ öffnen",
        "text": "Tippe in ClipDock unter „Verarbeitung“ auf „Audio extrahieren“ (Extract Audio). Die Umwandlung erfolgt lokal auf deinem iPhone oder iPad."
      },
      {
        "title": "Die Aufnahme auswählen",
        "text": "Wähle einen vorhandenen Download oder tippe auf „Aus Fotos auswählen“ beziehungsweise „Aus Dateien auswählen“."
      },
      {
        "title": "Den Dateinamen prüfen",
        "text": "Warte auf „Verarbeitung abgeschlossen“. Prüfe, ob der angezeigte Dateiname auf .m4a endet, und tippe auf „Datei teilen“ (Share File)."
      },
      {
        "title": "Einen Ordner wählen und die Tonspur anhören",
        "text": "Tippe auf „In Dateien sichern“. Wähle einen Ordner in iCloud Drive oder unter „Auf meinem iPhone“ und bestätige. Öffne die M4A-Datei dort und höre dir eine Stelle mit gut verständlicher Sprache an."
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
