import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "video-to-gif-iphone": {
    "title": "How to convert a video to GIF on iPhone and iPad",
    "description": "Apple Photos cannot export standalone GIFs. Learn how to turn a short iPhone clip into a lightweight GIF in ClipDock with the right length, frame rate, and width.",
    "intro": "iPhone Photos can loop a Live Photo inside your library, but it will not export a regular video as a standalone .gif file for Discord, Slack, forums, or chat apps. ClipDock converts clips directly on your device and lets you control clip length, frame rate, and pixel width so the GIF stays sharp without ballooning in size.",
    "overview": {
      "title": "Before you export: why GIFs get large and which settings to pick",
      "sections": [
        {
          "title": "Why Photos and Shortcuts fall short",
          "text": "Apple’s built-in Photos editor has no GIF export option, and the Shortcuts “Make GIF” action gives you minimal control over trimming, width, and frame rate. Doing the conversion in a dedicated tool lets you dial in file size before sharing."
        },
        {
          "title": "Why a short GIF can outweigh the original MP4",
          "text": "Modern iPhone videos use H.264 or HEVC compression that only stores changes between frames. GIF stores each frame separately in a 256-color palette, so extra seconds, higher pixel widths, and higher frame rates multiply file size quickly. Keeping the clip between 2 and 6 seconds usually makes the biggest difference."
        },
        {
          "title": "Practical starting points (free vs. VIP)",
          "text": "For chat reactions or memes, start with Custom at 8 fps and 360 px width—the tested 6-second example produces roughly 48 frames at an estimated 1.2 MB. For fast movement or UI demos, step up to 12 fps and 540 px; if a messaging app rejects the size, drop to 240 px or 6 fps first. Clips over 10 seconds, 15/24 fps, 720 px width, and the Clear*, Smooth*, and Long* presets require VIP."
        },
        {
          "title": "When to skip GIF and keep video or Live Photo",
          "text": "GIF never carries sound and looks banded on gradients. If you want audio or smoother motion on iOS, convert the moment to a Live Photo or trim it as a short MP4 instead.",
          "link": {
            "label": "Turn a video into a Live Photo with sound",
            "href": "/articles/video-to-live-photo-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "GIF is too big or arrives as a still image",
        "text": "Cut the clip shorter first—trimming two seconds saves far more space than dropping quality alone—then lower width or frame rate one step at a time. If the recipient only sees a frozen frame, send the file via Share File as a GIF document instead of taking a screenshot or letting a chat app re-encode it."
      }
    ],
    "faq": [
      {
        "question": "Can I keep audio when converting a video to GIF?",
        "answer": "No. The GIF format does not support audio tracks. If the reaction depends on sound, export a trimmed video or a Live Photo instead."
      },
      {
        "question": "Which Video to GIF options are free and which need VIP?",
        "answer": "Custom mode with clips up to 10 seconds, 6/8/12 fps, and 240/360/540 px widths is free. Options marked with a star—clips longer than 10 seconds, 15 or 24 fps, 720 px width, and the Clear*, Smooth*, and Long* presets—require VIP."
      }
    ],
    "steps": [
      {
        "title": "Open Video to GIF in Process",
        "text": "Switch to the Process tab at the bottom of ClipDock and tap Video to GIF. All conversion happens locally using videos already stored on your iPhone or iPad."
      },
      {
        "title": "Import the clip from Photos or Files",
        "text": "On Select Video, pick Choose from Photos for camera-roll clips or Choose from Files for saved recordings. You do not need to download anything through ClipDock first."
      },
      {
        "title": "Isolate the exact motion in Clip Range",
        "text": "Scrub the preview and tighten Clip Range around the moment you actually want looping. The example uses Custom mode and trims the clip down to about 6 seconds.",
        "sections": [
          {
            "title": "Custom mode vs. starred presets",
            "text": "Stay on Custom to adjust every parameter yourself without a subscription. Clear*, Smooth*, and Long* are VIP presets tuned for sharper frames, higher frame rates, or longer durations."
          },
          {
            "title": "Trim dead seconds before touching quality",
            "text": "Drag both round handles so the loop starts right on the action and ends cleanly. The selected start time, end time, and total duration appear above the timeline. Staying at or under 10 seconds keeps the export free and much easier to share."
          }
        ]
      },
      {
        "title": "Balance frame rate, width, and estimated size",
        "text": "Scroll down to set Frame Rate and Width, watch the live frame-count and size estimate update, then tap Start Processing. The example runs at 8 fps and 360 px wide, estimating 48 frames and about 1.2 MB.",
        "sections": [
          {
            "title": "Frame Rate (6 to 24* fps)",
            "text": "6 fps feels choppy but shrinks file size dramatically for static scenes. 8 fps is a reliable default for reactions, while 12 fps handles quick gestures and screen recordings better. 15* and 24* fps require VIP and generate much larger files."
          },
          {
            "title": "Width (240 to 720* px)",
            "text": "360 px looks crisp in mobile chat bubbles; 540 px is better when small text or UI elements must stay legible. 720* px requires VIP, and picking a width larger than the source video will not add real sharpness."
          },
          {
            "title": "Treat the size preview as a ballpark figure",
            "text": "Total frames equal duration times frame rate (6 seconds × 8 fps ≈ 48 frames), but final GIF size also depends on how much color and motion change across frames. Check the actual exported file if your target platform enforces strict upload limits."
          }
        ]
      },
      {
        "title": "Save to Photos or share the .gif directly",
        "text": "Once Processing Complete appears, tap Save to Photos to keep the animation in your library or Share File to send the .gif directly to Messages, Slack, Discord, or Files. Tapping Done closes the dialog without saving."
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example exported a roughly six-second GIF with Custom, 8 fps, and width 360. Paid preset settings were not verified."
  },
  "video-to-live-photo-iphone": {
    "title": "How to turn a video into a Live Photo on iPhone",
    "description": "Apple Photos cannot convert a regular video into a Live Photo. Pick a 3-second clip, set the still cover frame and sound, and save directly to iPhone Photos with ClipDock.",
    "intro": "Apple’s Photos app lets you turn a Live Photo into a video, but it has no built-in way to go the other direction—turning an ordinary MP4 or screen recording into a Live Photo with motion and optional sound. ClipDock converts clips right on your device, lets you choose the exact still cover image separately from the motion window, and saves straight to your Photos library.",
    "overview": {
      "title": "Before you convert: length limits, cover frames, and Live Photo vs. GIF",
      "sections": [
        {
          "title": "Live Photo vs. GIF vs. keeping a regular video",
          "text": "Live Photos keep Apple’s smooth video compression and can carry audio, then play back on long-press inside Photos or iMessage. GIFs work across Discord and Slack without Apple hardware, but strip audio and drop to 256 colors.",
          "link": {
            "label": "Convert a video to a shareable GIF instead",
            "href": "/articles/video-to-gif-iphone/"
          }
        },
        {
          "title": "Free 3-second cap and quality tiers (Balanced vs. HD* / Original*)",
          "text": "Standard Live Photos only hold a couple of seconds of motion around a shutter click. In ClipDock, clips up to 3 seconds on Balanced quality (tested with Keep Sound in the example below) are free; durations past 3 seconds plus HD* and Original* quality require VIP. If your favorite moment sits inside a longer recording, trim it down first.",
          "link": {
            "label": "Trim a longer clip before converting",
            "href": "/articles/trim-video-iphone/"
          }
        },
        {
          "title": "Motion range and still Cover Frame are independent",
          "text": "Clip Range decides which few seconds animate when someone presses and holds the Live Photo, whereas Cover Frame picks the single frame shown in your Photos grid or on your lock screen. Setting them separately keeps motion blur off your still thumbnail."
        },
        {
          "title": "Wallpaper support and preserving Live Photo motion when sharing",
          "text": "Whether a Live Photo animates on your iPhone lock screen depends on your iOS version and framing. When sending a Live Photo to friends, share through AirDrop or iMessage with Live enabled—social apps often flatten Live Photos into static JPEGs."
        }
      ]
    },
    "tips": [
      {
        "title": "The still thumbnail looks great, but the animation or sound feels off",
        "text": "Open the saved Live Photo in Apple Photos and press and hold it with volume up. Because Cover Frame only sets the resting image, verify the start cut, end cut, and audio independently—and use AirDrop or iMessage rather than screenshot-style sharing to keep Live data intact."
      }
    ],
    "faq": [
      {
        "question": "Can I set the exported Live Photo as an animated iPhone lock-screen wallpaper?",
        "answer": "Lock-screen Live Photo animation depends on your iPhone model, iOS version, and whether iOS detects clean motion framing. After saving, test it inside Settings → Wallpaper on your device."
      },
      {
        "question": "What are the free vs. VIP limits in Video to Live Photo?",
        "answer": "Converting up to 3 seconds using Balanced quality is free, with your choice of Keep Sound or Remove Sound. Clips longer than 3 seconds and the HD* or Original* quality tiers require VIP."
      }
    ],
    "steps": [
      {
        "title": "Open Video to Live Photo in Process",
        "text": "Switch to ClipDock’s Process tab at the bottom and tap Video to Live Photo. Conversion runs locally using videos stored on your iPhone or iPad."
      },
      {
        "title": "Pick your source clip from Photos or Files",
        "text": "On Select Video, tap Choose from Photos for camera-roll clips or Choose from Files for saved recordings—there is no need to download a file through ClipDock first."
      },
      {
        "title": "Set the Clip Range and still Cover Frame",
        "text": "Tighten Clip Range around the exact few seconds of movement, then pick a sharp still frame in Cover Frame. The tested run uses 00:00–00:03.",
        "sections": [
          {
            "title": "Clip Range (up to 3 seconds free)",
            "text": "Drag the start and end handles to isolate a short, steady burst of action and check the duration readout above the bar. Clips exceeding three seconds require VIP."
          },
          {
            "title": "Cover Frame: pick a clean key photo",
            "text": "Slide Cover Frame across the timeline until faces, text, or subjects look crisp with no closed eyes or blur. Changing the cover image does not shift your Clip Range boundaries."
          }
        ]
      },
      {
        "title": "Choose Sound and Live Photo Quality",
        "text": "Scroll down to Sound and Live Photo Quality, then tap Start Processing. The tested example keeps audio on Balanced quality.",
        "sections": [
          {
            "title": "Keep Sound vs. Remove Sound",
            "text": "Keep Sound preserves ambient audio or speech during the long-press playback; Remove Sound strips the soundtrack for a quiet visual loop."
          },
          {
            "title": "Balanced vs. HD* and Original*",
            "text": "Balanced works well for everyday Live Photos without a subscription. HD* and Original* are VIP tiers—though neither can sharpen detail that was missing from a low-resolution source clip."
          }
        ]
      },
      {
        "title": "Verify playback inside Apple Photos",
        "text": "Wait for the Live Photo saved to Photos confirmation, tap OK, then open Apple Photos and press and hold the new Live Photo to inspect its cover frame, motion start/end, and sound."
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example used a three-second range and Balanced quality and reached the app’s save confirmation. Long-press playback in Photos was not verified."
  },
  "transcode-video-iphone": {
    "title": "How to convert and compress videos on iPhone and iPad",
    "description": "Apple Photos has no video format or bitrate converter. Transcode MP4, MOV, or M4V clips locally on iPhone with ClipDock—balance H.264/HEVC, resolution, quality, and sound.",
    "intro": "Apple Photos saves camera clips as MOV/HEVC and offers no built-in way to convert containers to universal MP4 or dial down resolution and bitrate for smaller uploads. ClipDock’s Transcode Video runs offline on your iPhone or iPad, letting you pick the container, codec, resolution, and quality preset—or strip audio—before saving a separate copy.",
    "overview": {
      "title": "Before you transcode: container vs. codec vs. bitrate (and free vs. VIP)",
      "sections": [
        {
          "title": "Container (MP4, MOV, M4V) vs. Codec (H.264, HEVC*)",
          "text": "Output Format chooses the file wrapper: MP4 plays reliably across browsers, Windows, Android, and iOS; MOV and M4V suit Apple software and legacy media players. Inside that wrapper, Codec controls compression—H.264 offers the broadest compatibility across older apps and TVs, whereas HEVC* (VIP) compresses detail into smaller files when the receiving device supports it."
        },
        {
          "title": "How resolution, quality preset, and bitrate shrink file size",
          "text": "Lowering Resolution (such as 720p or 480p) or switching Output Quality to Smaller Size reduces file size far more reliably than re-encoding at the same dimensions. Bitrate controls data rate per second: Auto adjusts automatically, while Target Size* and Custom Bitrate* let VIP users aim for strict upload caps."
        },
        {
          "title": "Free controls vs. starred VIP options",
          "text": "Without a subscription, you can convert between MP4, MOV, and M4V using H.264, Original (non-HD) / 720p / 480p resolution, High Quality / Standard / Smaller Size presets, Keep Sound or Mute, and Auto bitrate—matching the tested 6-second 640×338 run below. 1080p*, original high resolution, HEVC*, Target Size*, and Custom Bitrate* require VIP."
        },
        {
          "title": "Cut dead footage first to save more space without losing clarity",
          "text": "Trimming off unused seconds shrinks a video faster than heavy compression, and cropping/padding canvas belongs in Resize / Canvas rather than Transcode Video.",
          "link": {
            "label": "Trim unwanted seconds before compressing",
            "href": "/articles/trim-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Compressed output looks blocky or barely shrunk",
        "text": "Always keep your original video and test settings on a short clip first. Re-transcoding an already compressed clip repeatedly smears text and dark gradients without saving much space—lower resolution one step (e.g., to 720p or 480p) or trim dead seconds instead."
      }
    ],
    "faq": [
      {
        "question": "Why did my transcoded video barely shrink—or turn out slightly larger?",
        "answer": "If the source clip was already heavily compressed or low bitrate, choosing High Quality or keeping Original dimensions with H.264 can allocate as much or more data than the original file. Switch Output Quality to Smaller Size, step Resolution down to 720p or 480p, or use VIP Target Size* / HEVC*."
      },
      {
        "question": "Will picking 720p or 1080p* make a low-resolution video look sharper?",
        "answer": "No. Upscaling a 640×338 or 480p clip only creates more pixels around the same blurry detail while increasing file size. Keep Original resolution (or step down when shrinking HD footage) and judge the actual playback preview."
      }
    ],
    "steps": [
      {
        "title": "Open Transcode Video in Process",
        "text": "Switch to ClipDock’s Process tab at the bottom and tap Transcode Video. All conversion runs locally on your iPhone or iPad."
      },
      {
        "title": "Import a video from Photos or Files",
        "text": "On Select Video, choose Choose from Photos or Choose from Files to pick your clip. Local clips work right away even if your ClipDock download list is empty."
      },
      {
        "title": "Set Output Format, Output Quality, Resolution, and Sound",
        "text": "Configure Output Format, Output Quality, Resolution, and Sound to match where the file is going—for example, MP4, Standard, Original, and Keep Sound.",
        "sections": [
          {
            "title": "Output Format: MP4 vs. MOV vs. M4V",
            "text": "Pick MP4 for everyday web uploads, messaging apps, and cross-platform sharing. Choose MOV or M4V only when a specific editor or Apple workflow asks for those containers."
          },
          {
            "title": "Output Quality: High Quality, Standard, or Smaller Size",
            "text": "High Quality prioritizes crisp text and fine textures, Standard balances clarity and size (used in the tested run), and Smaller Size pushes compression harder for email or chat limits. Final size still depends on motion and source complexity."
          },
          {
            "title": "Resolution (Original, 720p, 480p, 1080p*) and Sound",
            "text": "Original preserves source dimensions—640×338 in the tested example—while 720p and 480p downscale larger footage to save space; 1080p* and original HD/4K export require VIP. Set Sound to Keep Sound or Mute if you want a silent clip."
          }
        ]
      },
      {
        "title": "Select Codec and Bitrate, then review the summary",
        "text": "Scroll down to Codec, Bitrate, and the output summary card to verify every parameter before tapping Start Processing.",
        "sections": [
          {
            "title": "Codec: H.264 (free) vs. HEVC* (VIP)",
            "text": "Use H.264 when universal playback across Android, Windows, browsers, and older players matters most. HEVC* requires VIP and saves extra space at similar visual quality, though older apps may not accept HEVC MP4s."
          },
          {
            "title": "Bitrate: Auto vs. Target Size* and Custom Bitrate*",
            "text": "Auto chooses a bitrate suited to your chosen resolution and quality preset. Target Size* and Custom Bitrate* are VIP controls for hitting strict file-size caps—note that forcing too low a bitrate introduces visible blocking."
          },
          {
            "title": "What was tested in the illustrated version",
            "text": "The tested run used free settings—MP4 container, H.264 codec, Original resolution (640×338), Standard quality, Keep Sound, and Auto bitrate—exporting a roughly six-second video. VIP options (HEVC*, 1080p*, original high resolution, Target Size*, and Custom Bitrate*) were not run."
          }
        ]
      },
      {
        "title": "Verify playback and save or chain another tool",
        "text": "Compare the exported video’s file size and picture quality against your original—checking sharp text, dark shadows, and fast movement—before saving.",
        "sections": [
          {
            "title": "Preview first, then Save to Photos",
            "text": "Play the result from start to finish to confirm audio sync and duration, then tap Save to Photos (granting Photos permission on first save) and confirm the new copy appears in Apple Photos."
          },
          {
            "title": "Keep Processing, Share File, or Done",
            "text": "Tap Keep Processing to feed the transcoded clip straight into Resize, Trim, or Video to GIF, or Share File to send the file to Files, AirDrop, or another app. Done closes the screen without saving to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example exported a roughly six-second MP4/H.264 video using Original resolution, Standard quality, Keep Sound, and Auto bitrate."
  },
  "trim-video-iphone": {
    "title": "How to trim a video on iPhone and keep the part you need",
    "description": "Trim a video in iPhone Photos or ClipDock. Keep a middle segment, understand start and end times, and save a separate clip before further editing.",
    "intro": "You can shorten a video directly in Photos. Use ClipDock’s Trim Video when the source is in Files or when you want to send the selected segment into another processing tool. Set both ends of the range to keep the middle of a recording.",
    "tips": [
      {
        "title": "This trims time, not the canvas",
        "text": "Trim Video chooses which moments to retain. Use Resize / Canvas to adjust aspect ratio or canvas layout."
      }
    ],
    "faq": [
      {
        "question": "How do I keep a segment from the middle?",
        "answer": "Move the left handle to the first moment you want and the right handle to the last. For example, 00:10–00:16 retains six seconds. Check the displayed range, then play the export to catch an action or word cut off at either edge."
      },
      {
        "question": "Why does Even Split open VIP?",
        "answer": "Even Split requires VIP. Use Select Segment to keep one time range."
      }
    ],
    "steps": [
      {
        "title": "Open Trim Video in Process",
        "text": "In ClipDock, open the Process tab and tap Trim Video. Have the original video ready in Photos or Files."
      },
      {
        "title": "Choose the video to process",
        "text": "In Select Video, tap Choose from Photos or Choose from Files and select your video. You can import a video even when the download list is empty."
      },
      {
        "title": "Choose the trim mode and time range",
        "text": "Select Segment under Trim Mode, then move the two Trim Range handles.",
        "sections": [
          {
            "title": "Select Segment exports the chosen range",
            "text": "The left handle sets the start and the right sets the end. Times and selected duration appear above, with the export range repeated below. This example keeps 00:00–00:06 and produces a roughly six-second clip. The selected duration is the end time minus the start time."
          },
          {
            "title": "The preview duration is not the trim range",
            "text": "The preview card shows the original video duration. Trim Range identifies what will be retained. Check that you have not cut off the start of an action or the final words."
          },
          {
            "title": "Even Split* divides the whole video",
            "text": "Even Split divides the full video into equal pieces and exports them together. It requires VIP. Use Select Segment to keep a single range."
          }
        ]
      },
      {
        "title": "Check the result, then save or keep processing",
        "text": "Tap Start Processing, then play the exported clip to check its start and end. Save it or use Keep Processing to open it in another tool.",
        "sections": [
          {
            "title": "Preview and save",
            "text": "Play the result and check picture, duration, and sound, then tap Save to Photos. The first save may require permission to add photos and videos. After the success message, check the file in Photos."
          },
          {
            "title": "What the other buttons do",
            "text": "Keep Processing takes the result into tool selection. Share File opens sharing options. Done closes the result page; it does not save to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. Select Segment exported the opening six seconds of a roughly 2:26 video. Even Split opened the VIP page; its export was not tested.",
    "overview": {
      "title": "Choose how to trim your video",
      "sections": [
        {
          "title": "Trim a recording in Photos",
          "text": "Open the video in Photos and tap Edit. Move the two ends of the frame viewer to mark the section to keep, then tap Done. Choose Save Video as New Clip if you want to retain both the full recording and the shorter version.",
          "link": {
            "label": "Apple’s guide to trimming and saving a new clip",
            "href": "https://support.apple.com/guide/iphone/iph1d1344a2d/ios"
          }
        },
        {
          "title": "Keep one continuous range in ClipDock",
          "text": "Use Process → Trim Video → Select Segment. The example below exports 00:00–00:06 as a roughly six-second video. To keep a middle section such as 00:10–00:16, move both handles and confirm the six-second selected duration before processing."
        },
        {
          "title": "Removing a section from the middle takes two clips",
          "text": "Select Segment keeps one continuous range. To remove a middle section and keep both sides, export the portion before it and the portion after it separately, then join those clips in order. Even Split is a different, VIP mode for equal divisions.",
          "link": {
            "label": "Join the retained clips",
            "href": "/articles/join-videos-iphone/"
          }
        }
      ]
    }
  },
  "join-videos-iphone": {
    "title": "How to join several videos on iPhone and iPad",
    "description": "Apple Photos cannot merge multiple clips into one video. Combine videos sequentially on iPhone with ClipDock’s Stitch Videos—set clip order, check dimensions and audio, and save to Photos.",
    "intro": "Apple’s Photos app lets you trim a single clip, but it has no built-in way to merge several recordings into one continuous video. ClipDock’s Stitch Videos combines clips from Photos, Files, or Downloads straight on your device—putting your chosen main video first and letting you reorder every clip appended after it.",
    "overview": {
      "title": "Before you stitch: clip order, aspect ratio, duration, and audio",
      "sections": [
        {
          "title": "How Stitch Videos orders your clips (Main + appended list)",
          "text": "Unlike multi-track timelines where every clip slides freely, Stitch Videos locks the first video you pick as the opening clip, then plays appended clips (Clip 2, Clip 3, and so on) in top-to-bottom order. Choosing your true opening scene first saves having to rebuild the list later."
        },
        {
          "title": "Matching resolution and aspect ratio before joining",
          "text": "Stitch Videos does not include crop, padding, or canvas-sizing controls—its main preview only displays the opening source’s pixel dimensions (640×338 in the tested example). If you are mixing vertical iPhone clips with horizontal footage, normalize their aspect ratio first so subjects aren’t mismatched.",
          "link": {
            "label": "Match aspect ratios first with Resize / Canvas",
            "href": "/articles/resize-video-iphone/"
          }
        },
        {
          "title": "Audio handling, transitions, and rounded clip durations",
          "text": "Clips join back-to-back with their existing audio tracks and no crossfade transitions or background music overlay. Each row in the appended list rounds clip length to whole seconds (for example, 02:26 + 05:11 + 04:10 produced an 11:46 total), so always scrub across the join points in the preview before saving."
        },
        {
          "title": "Need to cut mistakes out of clips before merging?",
          "text": "Stitch Videos joins whole files end-to-end. If any clip has dead lead-in or unwanted middle sections, trim the clean segments first and stitch only the keepers together.",
          "link": {
            "label": "Trim individual clips before joining",
            "href": "/articles/trim-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Mixing portrait and landscape clips or mismatched sizes",
        "text": "Because Stitch Videos has no built-in canvas, crop, or background-fill controls, run mismatched clips through Resize / Canvas beforehand so every clip shares the same framing, then inspect the stitched result across every cut."
      },
      {
        "title": "Do not tap Quick Edit after arranging appended clips",
        "text": "The magic-wand icon next to the main clip opens Quick Edit. Returning to Stitch Videos from Quick Edit can clear your appended clip list—either make quick edits before adding clips, or recheck your appended list before tapping Start Processing."
      }
    ],
    "faq": [
      {
        "question": "Why does 2 clips added produce three videos joined together?",
        "answer": "The added counter only counts clips appended via Add Video, excluding your opening main video. One main clip plus two appended clips equals three clips in the final timeline."
      },
      {
        "question": "Why can’t I move Clip 2 above the main video?",
        "answer": "The up and down arrows only reorder the appended list, so the first appended clip’s up arrow stays disabled. To put a different video at the very beginning, go back and reselect the main video first."
      },
      {
        "question": "Can I add fade transitions, background music, or pick output resolution here?",
        "answer": "No. Stitch Videos focuses strictly on sequential joining and clip order, with no transition effects, music tracks, or independent resolution/quality pickers on that screen."
      },
      {
        "question": "Why wasn’t my joined video saved to Apple Photos after tapping Done?",
        "answer": "Done closes the result screen without exporting. Tap Save to Photos separately, grant Photos permission on first use, and wait for the Saved to Photos confirmation."
      }
    ],
    "steps": [
      {
        "title": "Open Stitch Videos in Process",
        "text": "Switch to ClipDock’s Process tab at the bottom and tap Stitch Videos. Stitching runs locally on your iPhone or iPad."
      },
      {
        "title": "Select and verify the opening main video",
        "text": "In Select Video, tap Choose from Photos (or Choose from Files) to pick the clip that should open your merged video, then inspect the main clip card on the setup screen.",
        "sections": [
          {
            "title": "Check filename, playback, and opening duration",
            "text": "Tap the center play button to confirm you picked the right take. The 02:26 timestamp shown in the example is just this main clip’s duration—not the final stitched length."
          },
          {
            "title": "Read the pixel readout (640×338)",
            "text": "Dimensions such as 640×338 report the opening video’s resolution rather than a quality selector. Stitch Videos offers no separate resolution, frame-rate, or bitrate picker."
          },
          {
            "title": "Why the badge starts at 0 clips added",
            "text": "0 clips added means you have only picked the opening main video so far. You need to append at least one additional clip under Processing Options to merge."
          }
        ]
      },
      {
        "title": "Append the rest of your clips with Add Video",
        "text": "Tap Add Video under Processing Options to open Select Videos to Stitch, then pick the remaining clips—the tested example continues with Choose from Photos.",
        "sections": [
          {
            "title": "Combine clips from Downloads, Photos, or Files",
            "text": "You can pull clips from Choose from Downloads (videos saved in ClipDock), Choose from Photos (your Camera Roll), or Choose from Files. Camera-roll clips do not need to be downloaded again."
          },
          {
            "title": "Multi-select in Photos and avoid duplicates",
            "text": "Tap multiple thumbnails in Photos—numbered badges show your selection order—then tap the top-right blue checkmark to import. Run Add Video again if you need clips from another source, and make sure you did not accidentally re-add the main video."
          }
        ]
      },
      {
        "title": "Verify the clip count and reorder appended clips",
        "text": "Confirm the total—2 clips added means three clips overall—and arrange Clip 2, Clip 3, and beyond in top-to-bottom playback order.",
        "sections": [
          {
            "title": "Reordering with the up and down arrows",
            "text": "Tap the up and down arrows beside any appended clip to swap positions. The top appended clip cannot move higher and the bottom clip cannot move lower; both arrows stay disabled if only one clip is appended."
          },
          {
            "title": "Replacing the opening main video",
            "text": "Because the main video sits outside the appended sorting list, changing which clip plays first requires going back to Select Video to pick a new main clip and re-adding the rest."
          },
          {
            "title": "Inspect thumbnails, durations, and remove extras",
            "text": "Use each row’s thumbnail, filename, and duration to double-check sequence and remove duplicates with the red trash icon. The tested run chains Main 02:26 → Clip 2 05:11 → Clip 3 04:10."
          }
        ]
      },
      {
        "title": "Start stitching and monitor progress",
        "text": "Tap Start Processing once the order looks right, then wait for the Processing video percentage bar to finish and load the result screen.",
        "sections": [
          {
            "title": "Completion alerts and switching away during long merges",
            "text": "Longer exports show a Notify me when complete toggle—turn it on and allow notifications if prompted. While ClipDock attempts to keep running in the background, iOS can pause long background tasks, so stay in the app for large multi-minute merges when possible."
          },
          {
            "title": "Cancel aborts the merge",
            "text": "Tapping Cancel terminates the export completely rather than hiding the progress sheet. Leave the dialog open until processing completes."
          }
        ]
      },
      {
        "title": "Scrub the join points and save to Apple Photos",
        "text": "Play the finished export (11:46 in the example) to confirm clip sequence, framing, and audio transitions before exporting.",
        "sections": [
          {
            "title": "Check each cut and final duration",
            "text": "Because individual input rows round durations to whole seconds, verify the true length on the output player and scrub straight to the join timestamps (around 02:26 and 07:37 in the example) to inspect framing and sound."
          },
          {
            "title": "Tap Save to Photos and confirm Saved to Photos",
            "text": "Tap Save to Photos, approve Photos access on first run, wait for the Saved to Photos confirmation banner, and verify the merged file in Apple Photos."
          },
          {
            "title": "Keep Processing, Share File, or Done",
            "text": "Use Keep Processing to send the merged video into Transcode, Resize, or Trim without exporting an intermediate copy, or Share File to send it elsewhere. Done dismisses the screen without saving to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example joined three clips, reordered the appended clips, played the 11:46 result, and received a Photos save confirmation. Returning through Quick Edit reset the appended list in this version."
  },
  "interleave-videos-iphone": {
    "title": "How to interleave video segments on iPhone and iPad",
    "description": "Use Interleave to alternate segments from different videos. Add your sources, choose how to divide them, and set the starting order and audio transitions.",
    "intro": "Use Interleave to alternate segments from different videos. Add your sources, choose how to divide them, and set the starting order and audio transitions.",
    "tips": [
      {
        "title": "The switching rhythm is uneven",
        "text": "Total Segments does not guarantee equally long cuts from every source. The example sources have different lengths, and the interface shows different per-segment durations."
      }
    ],
    "faq": [
      {
        "question": "How is it different from Stitch Videos?",
        "answer": "Stitch Videos joins complete clips in sequence. Interleave alternates segments from different sources."
      },
      {
        "question": "Why can the default Total Segments work despite its star?",
        "answer": "Up to five total segments are free. Check the selected value and the access notes together; a star on the control does not mean every value requires VIP."
      }
    ],
    "steps": [
      {
        "title": "Open Interleave in Process",
        "text": "Open Process, then tap Interleave."
      },
      {
        "title": "Choose the video to process",
        "text": "In Select Video, tap Choose from Photos or Choose from Files and select your video. You can import a video even when the download list is empty."
      },
      {
        "title": "Add videos A and B",
        "text": "The main source appears as A Current Video. Tap Add Video and choose B from downloads, Photos, or Files. In Photos, select the video and confirm with the top-right checkmark.",
        "sections": [
          {
            "title": "Added count versus total count",
            "text": "1 added, 2 videos total means one additional video plus the main source. A is the main video and its lock control cannot be used. Sorting and removal controls beside additional videos depend on their positions and counts."
          },
          {
            "title": "The example sources",
            "text": "A is about six seconds; B is about 2:26. Large differences in source length can produce very different segment durations. Trim sources to similar lengths first if you want more even switching."
          }
        ]
      },
      {
        "title": "Set the interleaving rules",
        "text": "The example uses Total Segments, 5 segments, Start with A, and the default 50 ms audio fade. Read the distribution explanation at the bottom.",
        "sections": [
          {
            "title": "Total Segments versus Fixed Duration*",
            "text": "With five total segments, A receives three segments of about two seconds each; B receives two of about 1:13 each. They alternate. Fixed Duration is a VIP option for time-based splitting."
          },
          {
            "title": "Start Order",
            "text": "Start with A begins with the main source; Start with B begins with B. Reread the distribution summary after changing it."
          },
          {
            "title": "Audio Fade",
            "text": "The default fade of about 50 ms softens each audio cut. The page describes free support for two videos, up to five segments, and the default fade. More sources, fixed duration, and custom fades require VIP."
          }
        ]
      },
      {
        "title": "Check the result, then save or keep processing",
        "text": "Tap Start Processing, then play through the transitions. Check which source comes first, the segment order, and the sound at each cut.",
        "sections": [
          {
            "title": "Preview and save",
            "text": "Play the result and check picture, duration, and sound, then tap Save to Photos. The first save may require permission to add photos and videos. After the success message, check the file in Photos."
          },
          {
            "title": "What the other buttons do",
            "text": "Keep Processing takes the result into tool selection. Share File opens sharing options. Done closes the result page; it does not save to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The A/B example used five total segments, Start with A, and the default 50 ms audio fade. The result displayed 02:31."
  },
  "segment-grid-video-iphone": {
    "title": "How to turn a video into a segment grid on iPhone and iPad",
    "description": "Split one video into time segments that play together in a grid. Choose the rows and columns, then set the sound and output dimensions.",
    "intro": "Split one video into time segments that play together in a grid. Choose the rows and columns, then set the sound and output dimensions.",
    "tips": [
      {
        "title": "The tiles are too small to see clearly",
        "text": "At a fixed output size, more tiles leave fewer pixels for each. Reduce the rows and columns or choose appropriate final dimensions."
      }
    ],
    "faq": [
      {
        "question": "Does this combine several separate video files?",
        "answer": "This tool uses different time segments of one video. It does not show the additional-source list used by Stitch Videos."
      },
      {
        "question": "Why is the default output silent?",
        "answer": "Mute is selected by default to avoid overlapping audio. Choose First Segment Audio if appropriate."
      }
    ],
    "steps": [
      {
        "title": "Open Segment Grid in Process",
        "text": "Open Process, then tap Segment Grid."
      },
      {
        "title": "Choose the video to process",
        "text": "In Select Video, tap Choose from Photos or Choose from Files and select your video. You can import a video even when the download list is empty."
      },
      {
        "title": "Set rows, columns, and sound",
        "text": "After importing one video, inspect Columns, Rows, and Sound. The example uses two columns, two rows, and default mute.",
        "sections": [
          {
            "title": "Rows × columns determines the tile count",
            "text": "2×2 creates four tiles and divides the source into four equal time segments. They play simultaneously, so the result is shorter. The displayed estimate may differ from the actual output."
          },
          {
            "title": "Mute and First Segment Audio",
            "text": "Mute avoids overlapping audio. First Segment Audio uses the first segment’s sound; check whether it suits the whole grid."
          },
          {
            "title": "Free settings and starred options",
            "text": "Start with the free 2×2 grid and Original Video Size. Three or more rows or columns, square output, and preserving each tile’s original size require VIP."
          }
        ]
      },
      {
        "title": "Choose the output dimensions",
        "text": "Open Export Size. This controls the whole output canvas, not the dimensions of one tile.",
        "sections": [
          {
            "title": "Original Video Size versus original size per tile",
            "text": "Original Video Size is 640×338 here, shared by all four tiles. Keep Each Tile Original Size shows 1280×676*. It preserves more pixels per tile and may substantially increase file size and processing time, subject to system limits."
          },
          {
            "title": "Landscape, portrait, and square",
            "text": "The list also offers 1280×720, 1920×1080, 1080×1920, and 1080×1080*. Choose for your intended display and check each tile for clarity and cropping."
          }
        ]
      },
      {
        "title": "Check the result, then save or keep processing",
        "text": "Tap Start Processing, then preview the grid. Check that each tile shows the intended segment and that the output size and sound suit your use.",
        "sections": [
          {
            "title": "Preview and save",
            "text": "Play the result and check picture, duration, and sound, then tap Save to Photos. The first save may require permission to add photos and videos. After the success message, check the file in Photos."
          },
          {
            "title": "What the other buttons do",
            "text": "Keep Processing takes the result into tool selection. Share File opens sharing options. Done closes the result page; it does not save to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example exported a muted 2×2 grid at Original Video Size. For the roughly six-second input, the estimate was about two seconds and the whole-second result label read about one second; neither is a frame-accurate measurement."
  },
  "resize-video-iphone": {
    "title": "How to change video aspect ratio and canvas on iPhone and iPad",
    "description": "Change a video’s aspect ratio on iPhone or iPad. Compare Fit and Fill, keep the full picture with borders, and distinguish canvas size from pixel resolution.",
    "intro": "To change the shape of a video, choose a canvas ratio and decide whether to keep the whole picture or crop its edges. ClipDock’s Resize / Canvas tool accepts videos from Photos or Files. You do not need to download them through ClipDock first.",
    "tips": [
      {
        "title": "Decide whether edge cropping is acceptable",
        "text": "Try Fit first when text or important subjects are near the edges. Try Fill for full coverage, and inspect important frames."
      }
    ],
    "faq": [
      {
        "question": "Does changing the ratio stretch the picture?",
        "answer": "Fit preserves proportions and adds background where needed. Preview other layouts before exporting to check for cropping or stretching."
      },
      {
        "question": "How do I change pixel resolution?",
        "answer": "This tool focuses on canvas ratio and layout. See the Resolution choices in Transcode Video for size and format conversion."
      }
    ],
    "steps": [
      {
        "title": "Open Resize / Canvas in Process",
        "text": "Open Process, then tap Resize / Canvas."
      },
      {
        "title": "Choose the video to process",
        "text": "In Select Video, tap Choose from Photos or Choose from Files and select your video. You can import a video even when the download list is empty."
      },
      {
        "title": "Choose the canvas ratio",
        "text": "Select Canvas Ratio, then check Layout and background color. The example uses 1:1, Fit, and black.",
        "sections": [
          {
            "title": "Original, 16:9, 9:16, 1:1, 4:3, and 3:4",
            "text": "Original keeps the source ratio. 16:9 is a common landscape ratio, 9:16 portrait, and 1:1 square. A ratio describes width relative to height, rather than a pixel resolution such as 1080p."
          },
          {
            "title": "Background Color*",
            "text": "#000000 is black. When Fit places a differently shaped picture inside the canvas, the remaining area shows this background. Changing the color requires VIP."
          }
        ]
      },
      {
        "title": "Choose Fit, Fill, or another layout",
        "text": "Open Layout, select a mode, then return to confirm the summary and tap Start Processing.",
        "sections": [
          {
            "title": "Fit keeps the whole picture",
            "text": "Fit scales the entire picture proportionally, potentially leaving background areas. Use it when subjects, subtitles, or edge details must remain visible."
          },
          {
            "title": "Fill covers the canvas",
            "text": "Fill scales proportionally to cover the canvas and may crop edges when the ratios differ. Check subtitles, heads, and side edges in the preview."
          },
          {
            "title": "Starred blur and multi-panel layouts",
            "text": "Blur 1:1*, Double 1:1*, Symmetric Double 1:1*, Triple 1:1*, and Triple Blur 1:1* are VIP blur-background or multi-panel layouts."
          }
        ]
      },
      {
        "title": "Check the result, then save or keep processing",
        "text": "Preview the output and check the canvas shape, edges, and background. With Fit, make sure the full picture remains visible before saving.",
        "sections": [
          {
            "title": "Preview and save",
            "text": "Play the result and check picture, duration, and sound, then tap Save to Photos. The first save may require permission to add photos and videos. After the success message, check the file in Photos."
          },
          {
            "title": "What the other buttons do",
            "text": "Keep Processing takes the result into tool selection. Share File opens sharing options. Done closes the result page; it does not save to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example exported a 1:1 canvas using Fit and a black background. Paid blur and multi-panel modes were not export-tested.",
    "overview": {
      "title": "Choose the canvas before you export",
      "sections": [
        {
          "title": "Aspect ratio and resolution answer different questions",
          "text": "A 9:16 canvas is taller than it is wide; 16:9 is wider than it is tall. Neither ratio specifies the number of pixels. Use Resize / Canvas for the shape and layout. If your goal is a smaller file, another format, or a different output resolution, start with Transcode Video.",
          "link": {
            "label": "Change format, resolution, or file size",
            "href": "/articles/transcode-video-iphone/"
          }
        },
        {
          "title": "Fit preserves the picture; Fill prioritizes coverage",
          "text": "For a landscape recording on a portrait canvas, Fit keeps the full frame and leaves background above and below it. Fill covers the portrait canvas by cropping the sides. Check a frame with faces or captions near the edges before choosing; a full canvas does not mean the full original picture is visible."
        },
        {
          "title": "What the illustrated result shows",
          "text": "The example below uses a six-second landscape clip, a 1:1 canvas, Fit, and the default black background. The result preview shows the landscape picture surrounded by background rather than stretched into a square. This is the illustrated output; it is not a before-and-after demonstration of every available layout."
        },
        {
          "title": "Decide which change you actually need",
          "text": "If the video is sideways, rotating it may solve the problem without adding a new canvas. Resize changes the surrounding shape; rotation changes the picture’s orientation. Check the result again before saving to Photos.",
          "link": {
            "label": "Rotate a sideways video",
            "href": "/articles/rotate-video-iphone/"
          }
        }
      ]
    }
  },
  "rotate-video-iphone": {
    "title": "How to rotate videos on iPhone and iPad",
    "description": "Fix a sideways or upside-down video from Photos, Files, or downloads on iPhone and iPad. Turn clips 90° or 180° locally in ClipDock and save a properly oriented copy.",
    "intro": "Orientation lock or starting a recording before your iPhone settles can leave a clip stuck sideways or upside down. While Apple Photos can rotate clips already in your library, ClipDock lets you rotate recordings stored in Files or downloaded videos directly—and chain straight into resizing, trimming, or compression without exporting twice.",
    "overview": {
      "title": "Rotate vs. Mirror vs. Canvas: fixing orientation without unexpected bars",
      "sections": [
        {
          "title": "When to use ClipDock instead of Apple Photos",
          "text": "If a video lives in your iPhone Photos library and only needs a quick turn, Photos → Edit → Crop handles it natively. Use ClipDock when the source sits in the Files app, came from a ClipDock download, or needs another edit right afterward—such as trimming or transcoding—in a single workflow."
        },
        {
          "title": "Rotation vs. Mirror vs. Resize / Canvas",
          "text": "Rotate turns the whole picture clockwise (90°), counterclockwise (-90°), or upside down (180°), swapping landscape and portrait dimensions on 90° turns. If signs or selfie captions read backward left-to-right, use Mirror Video instead; if you want to place a horizontal clip inside a vertical 9:16 frame, use Resize / Canvas.",
          "link": {
            "label": "Flip backward text with Mirror Video",
            "href": "/articles/mirror-video-iphone/"
          }
        },
        {
          "title": "Preview black bars do not mean black bars in the export",
          "text": "When a rotated portrait clip sits inside ClipDock’s landscape preview container, dark margins appear on the sides of the preview card. That is only the viewer padding—your exported file adopts the rotated aspect ratio cleanly without baking letterbox bars into the video unless you add them in Resize / Canvas.",
          "link": {
            "label": "Change aspect ratio or add canvas borders intentionally",
            "href": "/articles/resize-video-iphone/"
          }
        },
        {
          "title": "Original files stay untouched",
          "text": "Exporting saves a brand-new rotated video rather than overwriting your source clip. You can also pass the rotated output straight into another ClipDock tool before saving to Photos."
        }
      ]
    },
    "tips": [
      {
        "title": "Text still looks backwards after rotating 180°",
        "text": "Rotating turns the frame around its center, so mirrored selfie text stays mirrored even when right-side up. Run the clip through Mirror Video (H Flip) instead of rotating again."
      }
    ],
    "faq": [
      {
        "question": "Which rotation setting fixes an upside-down iPhone recording?",
        "answer": "Select 180 under Rotation and check the preview frame to confirm subjects and captions appear upright before tapping Start Processing."
      },
      {
        "question": "Does rotating a video alter its length or cut off the sides?",
        "answer": "No. Rotation keeps the full frame and original duration intact—for instance, the roughly six-second landscape clip in the example remains six seconds after a 90° clockwise turn."
      }
    ],
    "steps": [
      {
        "title": "Open Rotate Video in Process",
        "text": "Switch to ClipDock’s Process tab and tap Rotate Video. All rotation runs offline on your iPhone or iPad."
      },
      {
        "title": "Load the sideways or upside-down clip",
        "text": "Tap Choose from Photos for camera-roll videos or Choose from Files for clips saved in iCloud Drive or On My iPhone. Clips do not have to be in your ClipDock downloads first."
      },
      {
        "title": "Select Rotate Right 90, 180, or Rotate Left 90",
        "text": "Tap the rotation direction under Rotation and watch the preview update before starting. The tested example selects Rotate Right 90.",
        "sections": [
          {
            "title": "90° clockwise, 180°, and 90° counterclockwise",
            "text": "Rotate Right 90 turns a clip a quarter turn clockwise; Rotate Left 90 turns a quarter turn counterclockwise; 180 flips an upside-down recording upright. Quarter turns swap width and height between landscape and portrait."
          },
          {
            "title": "Ignore viewer bars around portrait previews",
            "text": "Because the preview box is wider than tall, a rotated vertical frame shows dark side margins inside the interface. Check the exported dimensions in Photos rather than mistaking viewer padding for encoded borders."
          }
        ]
      },
      {
        "title": "Verify orientation, then save or chain another edit",
        "text": "Tap Start Processing and play the result to verify that subjects, horizons, and on-screen text sit upright before exporting.",
        "sections": [
          {
            "title": "Save a new copy to Photos or share",
            "text": "Tap Save to Photos (approving photo-library permission if asked for the first time) to store the rotated clip without modifying the original, or tap Share File to send it to another app."
          },
          {
            "title": "Chain another tool or dismiss without saving",
            "text": "Tap Keep Processing to pass the rotated video directly into Trim, Resize / Canvas, or Transcode Video without creating extra intermediate files. Tapping Done simply closes the completion screen without saving to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example rotated a roughly six-second clip 90 degrees right; the change appeared in the preview and export."
  },
  "mirror-video-iphone": {
    "title": "How to flip a video on iPhone: horizontal or vertical",
    "description": "Flip an iPhone video in Photos, or use ClipDock for H Flip and V Flip. Compare the methods and check text, orientation, and the saved result.",
    "intro": "For a simple left-to-right flip, use the iPhone Photos app. In ClipDock, H Flip swaps left and right and V Flip swaps top and bottom. Both change the picture; neither makes the action play backward.",
    "tips": [
      {
        "title": "Text may reverse as well",
        "text": "Mirroring affects the entire picture. Check whether reversed text is acceptable for your clip."
      }
    ],
    "faq": [
      {
        "question": "Which mode swaps left and right?",
        "answer": "H Flip swaps left and right; V Flip swaps top and bottom. Use an object at the left edge as a reference: after H Flip it should appear at the right edge. A 180-degree rotation changes both directions."
      },
      {
        "question": "Does mirroring play the action backward?",
        "answer": "No. Use Reverse Video to reverse time order."
      }
    ],
    "steps": [
      {
        "title": "Open Mirror Video in Process",
        "text": "In ClipDock, open the Process tab and tap Mirror Video. Follow these steps when you want to select a flip mode or continue with another ClipDock tool afterward."
      },
      {
        "title": "Choose the video to process",
        "text": "In Select Video, tap Choose from Photos or Choose from Files and select your video. You can import a video even when the download list is empty."
      },
      {
        "title": "Preview the mirror effect",
        "text": "After importing, Mirror Mode shows the selected mode. This example uses H Flip. Inspect left-right details in the preview before opening the mode list."
      },
      {
        "title": "Distinguish flips from symmetry modes",
        "text": "Open Mirror Mode to see the options, choose one, return, and tap Start Processing.",
        "sections": [
          {
            "title": "H Flip, V Flip, and 180",
            "text": "H Flip swaps left and right. V Flip swaps top and bottom. 180 turns the picture half a turn. Check text or a clear landmark to distinguish the effects."
          },
          {
            "title": "Side Sym*, Top Sym*, and Center Sym*",
            "text": "These VIP modes create symmetry effects rather than simply flipping the full picture. Check the preview when choosing a mode."
          }
        ]
      },
      {
        "title": "Check the result, then save or keep processing",
        "text": "Preview the mirrored video and check left-right or top-bottom details. Text, logos, and embedded subtitles flip with the rest of the picture.",
        "sections": [
          {
            "title": "Preview and save",
            "text": "Play the result and check picture, duration, and sound, then tap Save to Photos. The first save may require permission to add photos and videos. After the success message, check the file in Photos."
          },
          {
            "title": "What the other buttons do",
            "text": "Keep Processing takes the result into tool selection. Share File opens sharing options. Done closes the result page; it does not save to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example exported H Flip. Paid symmetry entries were inspected, but their exports were not tested.",
    "overview": {
      "title": "Choose the flip you need",
      "sections": [
        {
          "title": "Horizontal flip in Photos",
          "text": "Open your video in Photos, enter Edit, choose Crop, then tap the Flip icon and save with Done. This is enough for a left-right mirror effect without installing another app.",
          "link": {
            "label": "Apple’s guide to flipping photos and videos",
            "href": "https://support.apple.com/guide/iphone/iph0f3ebb1dd/ios"
          }
        },
        {
          "title": "Horizontal or vertical flip in ClipDock",
          "text": "Open Process → Mirror Video, import a video, and choose H Flip or V Flip under Mirror Mode. The screenshots below show H Flip and the resulting left-right reversal. Use a recognizable object near an edge to check the direction before saving."
        },
        {
          "title": "Check lettering before you export",
          "text": "A flip affects the whole frame, including signs, logos, and burned-in subtitles. If the video is sideways, rotate it instead; a mirror effect will not correct a 90-degree orientation problem.",
          "link": {
            "label": "Rotate a sideways video",
            "href": "/articles/rotate-video-iphone/"
          }
        }
      ]
    }
  },
  "reverse-video-iphone": {
    "title": "How to reverse a video on iPhone and iPad",
    "description": "Apple Photos and iMovie for iOS cannot play a video backward. Reverse any iPhone clip locally in ClipDock, pick the right audio mode, and save it to Photos.",
    "intro": "If you searched Apple Photos or iMovie on your iPhone for a Reverse button and came up empty, you did not miss a hidden menu—neither app includes video reversal on iOS. ClipDock reverses local clips right on your iPhone or iPad and lets you mute, keep, or reverse the soundtrack separately.",
    "overview": {
      "title": "How to get a clean backward clip on the first try",
      "sections": [
        {
          "title": "Why you cannot reverse a video in iPhone Photos or iMovie",
          "text": "Apple Photos lets you trim, rotate, and mirror a video, while iMovie only offers a Reverse toggle on macOS—not on iPhone or iPad. Reversing requires re-encoding frames from the end back to the start, which is why a dedicated local tool is needed."
        },
        {
          "title": "Trim awkward lead-in and endings before reversing",
          "text": "When you reverse a clip, the very last second of your original recording becomes the opening shot. If you lower the phone or step out of frame at the end, that shake will open your reversed video. Trimming to the exact 3–10 second action first also speeds up processing.",
          "link": {
            "label": "Trim the clip before reversing it",
            "href": "/articles/trim-video-iphone/"
          }
        },
        {
          "title": "Choosing Mute, Keep Audio, or Reverse Audio",
          "text": "Mute (used in the tested example below) is usually cleanest when you plan to add music in Instagram Reels or TikTok, because reversed speech sounds garbled. Keep Audio plays your original soundtrack forward over backward visuals, while Reverse Audio flips the sound too for comedic or surreal effects. Since the example run was tested muted, listen to the export whenever you keep or reverse audio."
        },
        {
          "title": "Reverse vs. Mirror vs. Rotate",
          "text": "Reverse changes time direction—in the 6-second example, a clip that originally starts on a sea view and ends on people outdoors plays from the outdoor scene back to the sea. If your clip simply looks flipped left-to-right or sideways, use Mirror Video or Rotate Video instead.",
          "link": {
            "label": "Flip a video left-to-right with Mirror Video",
            "href": "/articles/mirror-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Your reversed clip opens with camera shake",
        "text": "Remember that the original ending becomes frame one. Run the clip through Trim Video to shave off the moment you tapped Stop Recording, then reverse the trimmed clip so the backward motion starts immediately."
      }
    ],
    "faq": [
      {
        "question": "Can I reverse a video in the built-in iPhone Photos app?",
        "answer": "No. iPhone Photos can trim, rotate, and flip horizontally, and it can apply Bounce to a Live Photo, but it cannot export a standard video running backward."
      },
      {
        "question": "Why does my reversed video have no sound?",
        "answer": "Mute is selected in the default example to avoid garbled reversed speech. Switch Sound to Keep Audio or Reverse Audio before tapping Start Processing, and play back the result to make sure the audio fits."
      }
    ],
    "steps": [
      {
        "title": "Open Reverse Video in Process",
        "text": "Open the Process tab in ClipDock and choose Reverse Video. Everything runs offline on your iPhone or iPad."
      },
      {
        "title": "Pick a clip from Photos or Files",
        "text": "Tap Choose from Photos or Choose from Files to load the recording you want to play backward. Clips shot with the iPhone camera work directly without any prior download."
      },
      {
        "title": "Select how to handle the soundtrack",
        "text": "Under Sound, pick Mute, Keep Audio, or Reverse Audio, then tap Start Processing. The example uses Mute.",
        "sections": [
          {
            "title": "When Mute is the safest pick",
            "text": "Choose Mute if you only want the visual rewind effect or intend to overlay music in another editor. Reversed dialogue and wind noise are rarely usable on their own."
          },
          {
            "title": "When to try Keep Audio or Reverse Audio",
            "text": "Keep Audio leaves narration or background music running forward while the picture rewinds. Reverse Audio flips sound effects like splashes or footsteps backward. Play the finished clip with volume up before saving."
          }
        ]
      },
      {
        "title": "Check the first frame and save your reversed clip",
        "text": "Scrub the result preview to verify the old ending now appears at the start and that the motion reads cleanly backward.",
        "sections": [
          {
            "title": "Save to your Photos library",
            "text": "Tap Save to Photos and allow photo-library access if prompted for the first time. Your original forward clip stays untouched; the reversed version saves as a new video."
          },
          {
            "title": "Chain another edit or export elsewhere",
            "text": "Tap Keep Processing to send the reversed clip straight into Trim, Rotate, or Video to GIF without saving an intermediate file. Use Share File to send it to another app, or Done to dismiss the screen without saving."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. Only Mute mode was tested. The result began at the end of the original clip; Keep Audio and Reverse Audio were not verified."
  },
  "change-video-speed-iphone": {
    "title": "How to speed up or slow down videos on iPhone and iPad",
    "description": "Speed up or slow down a clip with Change Speed. Choose a multiplier and check how it affects duration and sound before saving.",
    "intro": "Speed up or slow down a clip with Change Speed. Choose a multiplier and check how it affects duration and sound before saving.",
    "tips": [
      {
        "title": "Slower does not always mean smoother",
        "text": "Slow motion can reveal low source frame rate or motion blur. Compare a short sample rather than judging only by the multiplier."
      }
    ],
    "faq": [
      {
        "question": "How long is a video at 2x?",
        "answer": "Usually about half its original duration. Use the final output duration as the reference."
      },
      {
        "question": "Why is there no audio at high speed?",
        "answer": "The illustrated page explicitly states that speeds above 4x remove audio automatically."
      }
    ],
    "steps": [
      {
        "title": "Open Change Speed in Process",
        "text": "Open Process, then tap Change Speed."
      },
      {
        "title": "Choose the video to process",
        "text": "In Select Video, tap Choose from Photos or Choose from Files and select your video. You can import a video even when the download list is empty."
      },
      {
        "title": "Set speed and pitch behavior",
        "text": "Drag Speed and read the multiplier at the right and Estimated processed duration below. Confirm, then tap Start Processing.",
        "sections": [
          {
            "title": "Multiplier and duration",
            "text": "1x is original speed, above 1 is faster, and below 1 is slower. Duration is approximately the source duration divided by the multiplier: six seconds / 1.5 is about four seconds. Check the actual result."
          },
          {
            "title": "Preserve Pitch*",
            "text": "This VIP option retains pitch while changing speed. Without it, pitch may change. Listen carefully to dialogue or singing after export."
          },
          {
            "title": "Speed limits and fast-playback audio",
            "text": "The page lists 0.5x–2x as free. The wider 0.1x–32x range and pitch preservation need VIP. Speeds above 4x automatically remove audio."
          }
        ]
      },
      {
        "title": "Check the result, then save or keep processing",
        "text": "Play the output and check its pace, duration, and sound. If the result feels too fast or slow, adjust the multiplier and export again.",
        "sections": [
          {
            "title": "Preview and save",
            "text": "Play the result and check picture, duration, and sound, then tap Save to Photos. The first save may require permission to add photos and videos. After the success message, check the file in Photos."
          },
          {
            "title": "What the other buttons do",
            "text": "Keep Processing takes the result into tool selection. Share File opens sharing options. Done closes the result page; it does not save to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example used 1.50x with Preserve Pitch off, turning roughly six seconds into four seconds."
  },
  "edit-video-audio-iphone": {
    "title": "How to mute a video or change its volume on iPhone and iPad",
    "description": "Use Audio Editing to mute a video, adjust its volume, or replace its audio. Select a mode, check the settings, and listen to the result.",
    "intro": "Use Audio Editing to mute a video, adjust its volume, or replace its audio. Select a mode, check the settings, and listen to the result.",
    "tips": [
      {
        "title": "Audio is distorted or noisy",
        "text": "Check the original recording, then adjust moderately. Raising volume can amplify noise too. Keep the original for comparison."
      }
    ],
    "faq": [
      {
        "question": "Does this export an audio-only file?",
        "answer": "No. This tool edits sound within a video, and the example output remains a video. Use Extract Audio for an independent audio file."
      },
      {
        "question": "How can I confirm the chosen volume?",
        "answer": "Read the slider percentage and export history summary, then play the result."
      }
    ],
    "steps": [
      {
        "title": "Open Audio Editing in Process",
        "text": "Open Process, then tap Audio Editing."
      },
      {
        "title": "Choose the video to process",
        "text": "In Select Video, tap Choose from Photos or Choose from Files and select your video. You can import a video even when the download list is empty."
      },
      {
        "title": "Choose the audio processing mode",
        "text": "Select Mute, Volume, or Replace* under Processing Mode. Volume expands the level slider and fade switch.",
        "sections": [
          {
            "title": "Mute removes audio",
            "text": "Choose Mute when you only need the picture. Play the export to confirm sound was removed, rather than simply muting the player."
          },
          {
            "title": "Volume changes the audio level",
            "text": "Drag the volume slider and read the percentage beside it. 100% is the original level. Raising volume can also amplify noise, so listen to the export before saving."
          },
          {
            "title": "Replace* and Fade In/Out*",
            "text": "Replace changes the audio source; Fade In/Out fades sound at the ends. Both require VIP. For separate audio and video inputs, see Merge Audio and Video."
          }
        ]
      },
      {
        "title": "Check the result, then save or keep processing",
        "text": "Listen to the exported video and compare it with the original. To change loudness, make sure the slider percentage changes before exporting; 100% keeps the selected level at its original value.",
        "sections": [
          {
            "title": "Preview and save",
            "text": "Play the result and check picture, duration, and sound, then tap Save to Photos. The first save may require permission to add photos and videos. After the success message, check the file in Photos."
          },
          {
            "title": "What the other buttons do",
            "text": "Keep Processing takes the result into tool selection. Share File opens sharing options. Done closes the result page; it does not save to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example exported at Volume 100%; it did not demonstrate a changed volume level. Replace and Fade In/Out were not executed."
  },
  "add-watermark-video-iphone": {
    "title": "How to add a text watermark to videos on iPhone and iPad",
    "description": "Add a text watermark with ClipDock on iPhone or iPad. Choose text, size, and position, then preview and save the video.",
    "intro": "Add a text watermark with Add Watermark. Enter your text, choose its size and position, then preview the video before saving.",
    "tips": [
      {
        "title": "Preview before saving",
        "text": "Keep the watermark readable without hiding important content. Retain the original so that text, position, or style can be changed in another export."
      }
    ],
    "faq": [
      {
        "question": "Is an image watermark free?",
        "answer": "Image watermarks require VIP."
      },
      {
        "question": "How do I keep the watermark from covering important content?",
        "answer": "Preview several scenes and check the subject and subtitles. Move the watermark to a clear corner or adjust its size, then check the exported video before saving."
      }
    ],
    "steps": [
      {
        "title": "Open Add Watermark in Process",
        "text": "Open Process, then tap Add Watermark."
      },
      {
        "title": "Choose the video to process",
        "text": "In Select Video, tap Choose from Photos or Choose from Files and select your video. You can import a video even when the download list is empty."
      },
      {
        "title": "Set the watermark text and size",
        "text": "Choose Text under Watermark Type, then enter and confirm the text in Text Content. This settings example uses ClipDock Demo. The preview shows its position and approximate appearance.",
        "sections": [
          {
            "title": "Text and Image*",
            "text": "Text adds a text watermark. Image is the VIP image-watermark option."
          },
          {
            "title": "Text Size",
            "text": "The slider’s size percentage is 100% in this example. Check the preview to avoid covering the subject, subtitles, or important details."
          }
        ]
      },
      {
        "title": "Adjust position and appearance",
        "text": "Scroll to Watermark Position, color, background, stroke, and Opacity. Starred settings require VIP; seeing a default value does not mean it can be changed for free.",
        "sections": [
          {
            "title": "Watermark Position",
            "text": "Available positions include all four corners and center. The example uses bottom right. Choose a place clear of the subject and subtitles, checking landscape and portrait sources separately."
          },
          {
            "title": "Color, background, and stroke",
            "text": "Text Color changes the lettering; Show Background controls its backing; Text Stroke and Stroke Color control the outline. These entries are marked VIP. Check contrast across bright and dark scenes."
          },
          {
            "title": "Opacity*",
            "text": "The example shows 75%. Lower opacity makes the watermark fainter and potentially harder to read. Changing this parameter requires VIP."
          }
        ]
      },
      {
        "title": "Preview and save the watermarked output",
        "text": "Tap Start Processing, then preview the watermark on the exported video. Check its text, position, and readability across different scenes.",
        "sections": [
          {
            "title": "Check the watermark",
            "text": "Play the result and check the watermark’s text, legibility, position, and overlap with subjects or subtitles."
          },
          {
            "title": "Save to Photos or share",
            "text": "Tap Save to Photos and check Photos after the success message. Share File opens sharing options."
          },
          {
            "title": "Continue or finish",
            "text": "Keep Processing carries the result into further editing. Done closes the result page and does not save to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Entry and settings images use an iPhone 17 Pro Max simulator; the result is from a physical iPhone. Settings show ClipDock Demo, while the result uses Made by ClipDock on different footage. Only text watermarking was configured; paid style changes were not tested."
  },
  "capture-video-frames-iphone": {
    "title": "How to capture video frames on iPhone and iPad",
    "description": "Save a frame from a video as an image with Video Capture. Choose a clear moment, preview the frame, and save or share it.",
    "intro": "Save a frame from a video as an image with Video Capture. Choose a clear moment, preview the frame, and save or share it.",
    "tips": [
      {
        "title": "The frame looks blurry",
        "text": "Try a moment with less motion and inspect the original quality. Frame capture cannot repair existing blur."
      }
    ],
    "faq": [
      {
        "question": "Can it capture several frames at once?",
        "answer": "Batch* captures multiple frames and requires VIP. Use Single to choose and export one frame."
      },
      {
        "question": "How is this different from a phone screenshot?",
        "answer": "Video Capture exports a video frame, here a 640×338 JPEG. A phone screenshot can also include playback controls and system UI."
      }
    ],
    "steps": [
      {
        "title": "Open Video Capture in Process",
        "text": "Open Process, then tap Video Capture."
      },
      {
        "title": "Choose the video to process",
        "text": "In Select Video, tap Choose from Photos or Choose from Files and select your video. You can import a video even when the download list is empty."
      },
      {
        "title": "Choose capture mode and time",
        "text": "Select Capture Mode after importing, then use Capture Time to choose the moment. The example uses Single at 00:00 without a timestamp.",
        "sections": [
          {
            "title": "Single exports one frame",
            "text": "Drag the time slider, inspect the preview, and tap Export Image on a clear frame. The image contains the video picture, rather than app controls or the phone frame."
          },
          {
            "title": "Batch*, Smart*, and Sheet*",
            "text": "Batch, Smart, and Sheet are VIP entries for batch capture, smart frame selection, and preview sheets. Open the relevant mode to see its settings."
          },
          {
            "title": "Add Timestamp",
            "text": "This adds a time marker. Leave it off for a clean image, or turn it on to identify the source moment and check its position and readability after export."
          }
        ]
      },
      {
        "title": "Preview and save the image",
        "text": "Tap Export Image to open Screenshot Preview. Check the frame, dimensions, and file size, then use Save to Photos or Share File. Done closes the preview.",
        "sections": [
          {
            "title": "Dimensions come from the video",
            "text": "The source is 640×338 and the exported image shows the same dimensions. A larger phone screen cannot add detail to the source frame."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. Single-frame capture exported a 640×338 JPEG. Batch, Smart, and Sheet settings and outputs were not verified."
  },
  "extract-audio-iphone": {
    "title": "How to extract audio from a video on iPhone and iPad",
    "description": "Apple Photos cannot export audio-only tracks from a video. Pull the sound from any iPhone or iPad video as a clean M4A file in ClipDock and save it to Files.",
    "intro": "Apple Photos lets you mute a video, yet offers no built-in way to save its soundtrack as an audio file for Voice Memos, GarageBand, podcasts, or study notes. ClipDock’s Extract Audio pulls the sound track straight from any video in Photos or Files into a native .m4a file in one tap.",
    "overview": {
      "title": "Format, storage destination, and prep before extracting audio",
      "sections": [
        {
          "title": "Why Photos cannot save audio—and why ClipDock exports .m4a",
          "text": "iOS Photos only handles images and video containers, so you will not see an Audio Only export option there. Extract Audio starts immediately as soon as you pick a video and outputs an .m4a file—Apple’s native AAC audio format that opens cleanly in Files, Voice Memos, iMovie, and GarageBand without a format menu."
        },
        {
          "title": "Save to Files, not Apple Photos",
          "text": "Because .m4a contains no video frames, Apple Photos cannot store it, so ClipDock shows Share File instead of Save to Photos when extraction finishes. Use Save to Files inside the iOS share sheet to keep a permanent copy in iCloud Drive or On My iPhone."
        },
        {
          "title": "Want just one quote or song snippet? Trim the video first",
          "text": "Extract Audio processes the entire selected video immediately without a timeline scrubber. If you only need a ten-second soundbite from a longer recording, shorten the video in Trim Video first and then extract the audio from that trimmed clip.",
          "link": {
            "label": "Trim a video down to the soundbite you want",
            "href": "/articles/trim-video-iphone/"
          }
        },
        {
          "title": "Extracting audio from an online video link",
          "text": "Extract Audio works on local files already on your device. If the soundtrack lives in a YouTube video or social post you have permission to save, download the video into ClipDock first, then run Extract Audio on the saved clip.",
          "link": {
            "label": "Download a YouTube video to your device first",
            "href": "/articles/download-youtube-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "The extracted .m4a file is silent",
        "text": "Play the original video with your iPhone side mute switch off and volume up to confirm it actually contains an audio track. Screen recordings made with the microphone off or muted exports have no sound data to extract, and extraction will not boost quiet speech."
      },
      {
        "title": "You do not need prior downloads inside ClipDock",
        "text": "Seeing an empty ClipDock downloads list only means no web downloads are stored inside the app yet. Tap Choose from Photos or Choose from Files on Select Video to pull audio directly from your camera roll or iCloud Drive."
      }
    ],
    "faq": [
      {
        "question": "Can I export MP3 or WAV instead of M4A in Extract Audio?",
        "answer": "No. Extract Audio outputs an .m4a file directly with no format selector. Most Apple apps and modern media players play .m4a natively."
      },
      {
        "question": "Why is there no Save to Photos button on the result screen?",
        "answer": "Apple Photos only accepts photos and videos, not standalone audio tracks. Tap Share File and choose Save to Files to keep the .m4a track on your device or in iCloud Drive."
      },
      {
        "question": "Can I paste a YouTube or TikTok URL straight into Extract Audio?",
        "answer": "No—Extract Audio reads local video files from Photos or Files. Download an authorized video through Extract → Video first, or import a recording you already saved on your iPhone."
      }
    ],
    "steps": [
      {
        "title": "Open Extract Audio in Process",
        "text": "Switch to ClipDock’s Process tab and tap Extract Audio."
      },
      {
        "title": "Select the video from Photos or Files",
        "text": "On Select Video, tap Choose from Photos for camera-roll videos or Choose from Files for saved recordings. Extraction begins the instant you confirm the video—there is no extra settings screen or Start button."
      },
      {
        "title": "Wait for the .m4a file and open Share File",
        "text": "When Processing Complete appears showing the new .m4a output, tap Share File to export the track. Tapping Done dismisses the dialog without saving the audio anywhere."
      },
      {
        "title": "Save to Files or send to another app",
        "text": "In the iOS share sheet, tap Save to Files to pick an iCloud Drive or On My iPhone folder, or send the .m4a directly to Voice Memos, Notes, or an audio editor. Open the saved file afterward to confirm duration and sound."
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. Selecting the source generated M4A directly without a format menu. The screenshots reach the share sheet, not a completed Files save. System sharing labels may follow the device language."
  },
  "change-video-md5-iphone": {
    "title": "How to use the video MD5 tool on iPhone and iPad",
    "description": "Use Change MD5 to create a processed copy of a video. If you need to confirm a different MD5 hash, compare the original and output files with a hash checker.",
    "intro": "Use Change MD5 to create a processed copy of a video. If you need to confirm a different MD5 hash, compare the original and output files with a hash checker.",
    "tips": [
      {
        "title": "Verify the actual files",
        "text": "A changed filename does not prove the MD5 changed. Calculate and compare input and output hashes if your use depends on the digest, rather than relying on the completion screen."
      }
    ],
    "faq": [
      {
        "question": "Does it improve quality or reduce file size?",
        "answer": "An MD5 hash identifies file contents; it is not a measure of video quality or compression. Use Transcode Video to reduce file size."
      },
      {
        "question": "Does a changed digest change my rights to use the video?",
        "answer": "No. File-digest changes do not alter content rights."
      }
    ],
    "steps": [
      {
        "title": "Open Change MD5 in Process",
        "text": "Open Process, then tap Change MD5."
      },
      {
        "title": "Choose a video and wait for processing",
        "text": "Choose a video from Photos or another available source. Processing starts directly without a separate settings page.",
        "sections": [
          {
            "title": "There is no target-digest input",
            "text": "There is no field for entering a target MD5. This tool does not let you choose an arbitrary digest value."
          }
        ]
      },
      {
        "title": "Check the result, then save or keep processing",
        "text": "Check the new file, then save or share it. If your workflow requires a different MD5, calculate and compare the original and output hashes; a new filename alone is not confirmation.",
        "sections": [
          {
            "title": "Preview and save",
            "text": "Play the result and check picture, duration, and sound, then tap Save to Photos. The first save may require permission to add photos and videos. After the success message, check the file in Photos."
          },
          {
            "title": "What the other buttons do",
            "text": "Keep Processing takes the result into tool selection. Share File opens sharing options. Done closes the result page; it does not save to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example reached the output page with a new _md5.mp4 file. Input and output MD5 hashes were not compared."
  },
  "merge-audio-video-iphone": {
    "title": "How to combine a video with an audio file on iPhone",
    "description": "Combine video with a sound file or audio from another Photos video in ClipDock. Prepare source lengths and check synchronization before saving.",
    "intro": "In ClipDock, open Process → Merge Audio and Video, select the video for the picture, then select a separate sound source. You can choose an audio file or take audio directly from another video in Photos.",
    "tips": [
      {
        "title": "Sound is out of sync or the ending is wrong",
        "text": "If the wrong sound plays, reopen Audio Source and check the selected filename. If the sound starts at the wrong moment or ends too soon, prepare the source media separately and merge again: this screen has no timing-offset, looping, or audio-trim controls. Check the export before saving it."
      }
    ],
    "faq": [
      {
        "question": "Must I extract audio first?",
        "answer": "No. Choose Extract audio from Photos video to use sound directly from another video."
      },
      {
        "question": "Can I adjust the ratio of two audio tracks?",
        "answer": "This page does not provide mixing-ratio or multi-track controls. Prepare the audio separately if you need to mix tracks."
      }
    ],
    "steps": [
      {
        "title": "Open Merge Audio and Video in Process",
        "text": "In ClipDock, open the Process tab and tap Merge Audio and Video. Start with the video whose picture you want to keep; choose the sound source afterward."
      },
      {
        "title": "Choose the video to process",
        "text": "In Select Video, tap Choose from Photos or Choose from Files and select your video. You can import a video even when the download list is empty."
      },
      {
        "title": "Choose the video source first",
        "text": "Import the video whose picture you want to retain. The card shows its preview, dimensions, and duration. Audio Source initially reads Not Selected.",
        "sections": [
          {
            "title": "Picture and audio sources are separate",
            "text": "Choose which file supplies the picture before selecting sound. A visible video preview does not mean the audio source has been set."
          }
        ]
      },
      {
        "title": "Choose the audio source",
        "text": "Tap Audio Source. The dialog offers Choose from Files and Extract audio from Photos video.",
        "sections": [
          {
            "title": "Choose from Files",
            "text": "Select a prepared audio file through the system file picker."
          },
          {
            "title": "Extract audio from Photos video",
            "text": "This takes sound from a Photos video. The example selects another video here without first exporting an independent audio file."
          }
        ]
      },
      {
        "title": "Confirm the source and merge",
        "text": "Audio Source now shows the selected filename. Check it and tap Start Processing.",
        "sections": [
          {
            "title": "No additional mixing controls are shown",
            "text": "Audio Source selects the sound input. This page has no separate mixing levels, timing offset, looping, or audio-trim controls. Prepare your sources first if you need those adjustments, and listen to the export."
          }
        ]
      },
      {
        "title": "Check the result, then save or keep processing",
        "text": "Play the merged video before saving. Check the audio source, initial sync, volume, and ending, especially when the source files have different durations.",
        "sections": [
          {
            "title": "Preview and save",
            "text": "Play the result and check picture, duration, and sound, then tap Save to Photos. The first save may require permission to add photos and videos. After the success message, check the file in Photos."
          },
          {
            "title": "What the other buttons do",
            "text": "Keep Processing takes the result into tool selection. Share File opens sharing options. Done closes the result page; it does not save to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example generated a roughly six-second video using audio from another Photos video. The merged track was not listened through segment by segment.",
    "overview": {
      "title": "Prepare the picture and sound",
      "sections": [
        {
          "title": "Two inputs, one video result",
          "text": "Have your picture source ready in Photos or Files, plus either an audio file in Files or a second video in Photos that supplies the sound. Selecting the first video does not also select the second source. The example below uses audio from another Photos video and produces a roughly six-second video."
        },
        {
          "title": "Decide whether you need a timeline editor",
          "text": "This tool selects a sound source but has no controls for track balance, a delayed start, looping, or trimming the audio. If you need narration over music or a sound that begins several seconds into the video, prepare that soundtrack separately before importing it."
        },
        {
          "title": "Check the beginning and the ending",
          "text": "Prepare source lengths for the section you need. Do not assume that a short soundtrack will loop or that longer audio will extend the picture. Play the exported video to check the selected sound, synchronization, volume, and the final seconds before saving.",
          "link": {
            "label": "Trim the video to the intended duration",
            "href": "/articles/trim-video-iphone/"
          }
        }
      ]
    }
  }
};
