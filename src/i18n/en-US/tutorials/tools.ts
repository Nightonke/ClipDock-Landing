import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "video-to-gif-iphone": {
    "title": "How to convert a video to GIF on iPhone and iPad",
    "description": "Turn a short video into a looping GIF on iPhone or iPad. Adjust the frame rate and width in ClipDock and check the file size before sending.",
    "intro": "Start with one complete movement, like a wave. Cut the pause before the hand goes up and the pause after it drops. Then choose how many frames to keep per second.",
    "overview": {
      "title": "How long should the loop be?",
      "sections": [
        {
          "title": "Watch the jump back to the start",
          "text": "The last frame leads straight into the first. For a wave, try starting and ending with the hand in the same position. If the loop seems to pause, look for extra frames at either end."
        },
        {
          "title": "Count the frames",
          "text": "At 8 frames per second, a six-second clip uses 48 frames. Trim the same loop to four seconds and it takes 32 frames. The difference in bytes depends on what’s in those frames."
        },
        {
          "title": "Change one setting at a time",
          "text": "If the gesture looks choppy, try a higher frame rate. If lettering is hard to read, try a larger width. Keeping the clip range the same makes it easier to compare two exports."
        },
        {
          "title": "When the sound matters",
          "text": "A GIF is silent. If the moment depends on a laugh or a line of dialogue, keep a short video or make a Live Photo with sound.",
          "link": {
            "label": "Turn a video into a Live Photo with sound",
            "href": "/articles/video-to-live-photo-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "The GIF looks like a still image in chat",
        "text": "Open the .gif file and check whether it moves. If it plays there, try Share File and send it as an attachment. Some apps show a still preview until the recipient opens the file."
      }
    ],
    "faq": [
      {
        "question": "Where can I check the finished GIF’s size?",
        "answer": "In Process, tap the clock icon to open Export History. Find the .gif file and read the size beside its date. If it’s over your upload limit, shorten the clip or lower the width setting."
      },
      {
        "question": "Which Video to GIF options are free and which need VIP?",
        "answer": "In Custom, you can make a GIF up to 10 seconds long at 6, 8 or 12 fps and choose 240, 360 or 540 for Width. Longer clips, 15 or 24 fps, width 720 and the Clear, Smooth and Long presets require VIP."
      }
    ],
    "steps": [
      {
        "title": "Open Video to GIF in Process",
        "text": "Switch to the Process tab at the bottom of ClipDock and tap Video to GIF. All conversion happens locally using videos already stored on your iPhone or iPad."
      },
      {
        "title": "Import the clip from Photos or Files",
        "text": "Tap Choose from Photos or Choose from Files. Pick the recording that contains the movement you want to repeat."
      },
      {
        "title": "Set the start and end of the loop",
        "text": "Play the source clip to find the action. In this example the video is already six seconds long, so Clip Range covers the whole clip.",
        "sections": [
          {
            "title": "Choose Custom",
            "text": "Custom lets you set the frame rate and width separately. A star marks a VIP option."
          },
          {
            "title": "Set Clip Range",
            "text": "Drag the round handles to the first and last moments you want. Check the times and duration next to Clip Range."
          }
        ]
      },
      {
        "title": "Set Frame Rate and Width",
        "text": "Try the settings in the screenshot first. Choose 8 fps and 360, read the estimate below Width, then tap Start Processing.",
        "sections": [
          {
            "title": "Adjust motion",
            "text": "For the same six seconds, 6 fps gives 36 frames and 12 fps gives 72. Try 12 fps if the hand seems to jump between positions."
          },
          {
            "title": "Check small details",
            "text": "If text is hard to read with Width set to 360, try 540. If you only need to show a broad gesture, compare the result at 240."
          },
          {
            "title": "Read the estimate",
            "text": "This screen estimates 1.2 MB for 48 frames. A different scene at the same settings can produce a different file size. Check the exported GIF before relying on that estimate."
          }
        ]
      },
      {
        "title": "Save or send the GIF",
        "text": "When Processing Complete appears, tap Save to Photos to keep the animation in your library or Share File to send the .gif. Done closes the dialog."
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example exported a roughly six-second GIF with Custom, 8 fps, and width 360. Paid preset settings were not verified."
  },
  "video-to-live-photo-iphone": {
    "title": "How to turn a video into a Live Photo on iPhone",
    "description": "Turn a video into a Live Photo on iPhone with ClipDock. Choose a short stretch of motion, pick the still image and decide whether to keep the sound.",
    "intro": "Set Clip Range first, then choose a Cover Frame within that range. For a portrait, you could start the motion just before someone smiles and use their full smile as the still image.",
    "overview": {
      "title": "Which moment should the photo show?",
      "sections": [
        {
          "title": "Decide how you’ll share it",
          "text": "Choose a Live Photo if you want a still image that moves when you press and hold it in Photos. For a silent loop you can send as a file, try a GIF.",
          "link": {
            "label": "Make a looping GIF",
            "href": "/articles/video-to-gif-iphone/"
          }
        },
        {
          "title": "Find the action in a longer recording",
          "text": "You can choose a short range directly in Video to Live Photo. If the moment is hard to find on a long timeline, trim the video to the scene first.",
          "link": {
            "label": "Trim a longer clip before converting",
            "href": "/articles/trim-video-iphone/"
          }
        },
        {
          "title": "Pick a still from that range",
          "text": "Moving Cover Frame changes the still image without moving the start or end of the clip. If you adjust the range afterward, check the cover again. It has to stay inside the new range."
        },
        {
          "title": "If someone receives a still image",
          "text": "Press and hold the original in Photos. If it moves there, check whether the sharing app supports Live Photos. Send the short video when the recipient needs to see the motion with sound."
        }
      ]
    },
    "tips": [
      {
        "title": "The photo starts or ends too soon",
        "text": "Change Clip Range to include the missing action. Moving Cover Frame alone won’t add time. If the motion looks right but you hear nothing, check the original audio and the Sound setting."
      }
    ],
    "faq": [
      {
        "question": "Will it move on my Lock Screen?",
        "answer": "Try the saved Live Photo in Settings → Wallpaper and check the preview on your iPhone. The save confirmation in ClipDock doesn’t tell you whether the wallpaper will animate."
      },
      {
        "question": "Which settings need VIP?",
        "answer": "Balanced quality is free for clips up to three seconds, with either sound setting. Longer clips and the HD and Original quality settings require VIP."
      }
    ],
    "steps": [
      {
        "title": "Open Video to Live Photo in Process",
        "text": "Switch to ClipDock’s Process tab at the bottom and tap Video to Live Photo. Conversion runs locally using videos stored on your iPhone or iPad."
      },
      {
        "title": "Pick your source clip from Photos or Files",
        "text": "Tap Choose from Photos or Choose from Files and select the recording. Here the source video runs for six seconds."
      },
      {
        "title": "Choose the motion and cover",
        "text": "The example uses 00:00–00:03 for the motion and 00:00 for the cover. To show a later moment as the still, move the Cover Frame slider to the right.",
        "sections": [
          {
            "title": "Clip Range",
            "text": "Drag the round handles around the movement you want to keep. The times on the right show the start, end and length of your selection."
          },
          {
            "title": "Cover Frame",
            "text": "Watch the small thumbnail as you move the slider. For a portrait, pause on a sharp frame with the person’s eyes open."
          }
        ]
      },
      {
        "title": "Choose Sound and Live Photo Quality",
        "text": "The example uses Keep Sound and Balanced. Choose your settings and tap Start Processing.",
        "sections": [
          {
            "title": "Sound",
            "text": "Use Keep Sound if you want to hear the original clip when the photo plays. Choose Remove Sound to leave out background noise or speech."
          },
          {
            "title": "Live Photo Quality",
            "text": "Try Balanced first. If the cover looks blurry, look for a sharper frame in the source before trying a higher quality setting."
          }
        ]
      },
      {
        "title": "Check the saved Live Photo",
        "text": "When “Live Photo saved to Photos” appears, tap OK. Open the new photo in Photos, look at the still image, then press and hold to check motion and sound."
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example used a three-second range and Balanced quality and reached the app’s save confirmation. Long-press playback in Photos was not verified."
  },
  "transcode-video-iphone": {
    "title": "How to convert and compress videos on iPhone and iPad",
    "description": "Convert video to MP4, MOV or M4V locally on iPhone or iPad. Try a smaller export in ClipDock and check file size and playback before uploading.",
    "intro": "If the video is too large to send, start with Smaller Size under Output Quality and leave Bitrate on Auto. If the recipient can’t play the file, check which format and codec their player accepts.",
    "overview": {
      "title": "What needs to change?",
      "sections": [
        {
          "title": "The file won’t play",
          "text": "MP4 is a file format. H.264 and HEVC are ways of encoding the video inside it. If a player rejects an MP4 encoded with HEVC, try MP4 with H.264."
        },
        {
          "title": "The file is too large",
          "text": "For a screen recording, see whether you can still read the smallest text after compression. If the file is still too large, go back to the source and try 720p or 480p."
        },
        {
          "title": "Original resolution asks for VIP",
          "text": "Original requires VIP if the longer side exceeds 1280 pixels or the shorter side exceeds 720. The 640×338 clip here is below both limits. For a larger video, try 720p or 480p to export without VIP."
        },
        {
          "title": "Only part of the recording matters",
          "text": "If you’re sending one answer from an interview, trim the recording to that answer first. Check the shorter file’s size before reducing picture quality.",
          "link": {
            "label": "Trim unwanted seconds before compressing",
            "href": "/articles/trim-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Text looks blocky after compression",
        "text": "Go back to the original file, keep the resolution and try Standard or High Quality. Pause on a frame with small text and compare it with the same frame in the original."
      }
    ],
    "faq": [
      {
        "question": "Why did the file get bigger?",
        "answer": "A video may already use very little data per second. Encoding it again at a higher bitrate can make the file larger. If the original plays and fits the upload limit, keep it."
      },
      {
        "question": "Will 720p make the 640×338 example sharper?",
        "answer": "No. The 720p setting limits the longer side to 1280 pixels. A clip that’s already smaller stays at its original dimensions, so the 640×338 source gains no detail."
      }
    ],
    "steps": [
      {
        "title": "Open Transcode Video in Process",
        "text": "Switch to ClipDock’s Process tab at the bottom and tap Transcode Video. All conversion runs locally on your iPhone or iPad."
      },
      {
        "title": "Import a video from Photos or Files",
        "text": "Tap Choose from Photos or Choose from Files. Note the original file size if you want to measure how much space you save."
      },
      {
        "title": "Choose the format, quality and resolution",
        "text": "The screenshot shows MP4, Standard, Original and Keep Sound. To compare compression settings, export once with Standard and again from the same source with Smaller Size.",
        "sections": [
          {
            "title": "Output Format",
            "text": "Select MP4 unless the app you’re using asks for MOV or M4V. You’ll choose the video codec lower on the same screen."
          },
          {
            "title": "Output Quality",
            "text": "For everyday sharing, try Standard. Choose Smaller Size if the file is too large or High Quality if you need to preserve more detail."
          },
          {
            "title": "Resolution and Sound",
            "text": "Original keeps the source dimensions. The 720p and 480p settings can scale down larger videos. Choose Keep Sound for speech or Mute for a silent copy."
          }
        ]
      },
      {
        "title": "Review Codec and Bitrate",
        "text": "Scroll to the bottom. Read the summary under Bitrate before tapping Start Processing.",
        "sections": [
          {
            "title": "Codec",
            "text": "The example uses H.264. If you choose HEVC*, check that the receiving app can play it. HEVC and the 1080p resolution setting require VIP."
          },
          {
            "title": "Bitrate",
            "text": "Auto works with your quality setting. With VIP, Target Size* estimates a bitrate from the duration and requested size. Custom Bitrate* lets you set the rate directly. The finished file can still exceed an upload limit."
          },
          {
            "title": "What to look for in the summary",
            "text": "For the example, the summary ends with Keep Sound and Auto Bitrate. If you see Mute and the clip needs dialogue, change Sound before starting."
          }
        ]
      },
      {
        "title": "Check playback and file size",
        "text": "Play the result. Listen for speech that’s out of sync and look for lost detail in moving subjects.",
        "sections": [
          {
            "title": "Keep a copy",
            "text": "Tap Save to Photos and allow access if asked, or use Share File → Save to Files. When saving two versions to Files, include the quality setting in each name."
          },
          {
            "title": "Compare exports in ClipDock",
            "text": "Tap Done and return to Process. Open Export History with the clock icon. Compare the sizes beside the two exports and check the smaller file against your upload limit."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example exported a roughly six-second MP4/H.264 video using Original resolution, Standard quality, Keep Sound, and Auto bitrate."
  },
  "trim-video-iphone": {
    "title": "How to trim a video on iPhone and keep the part you need",
    "description": "Trim a video in iPhone Photos or ClipDock. Keep a single passage, save a shorter copy or cut out the middle and join the two ends.",
    "intro": "You can shorten a video directly in Photos. Use ClipDock’s Trim Video when the source is in Files or when you want to send the selected segment into another processing tool. Set both ends of the range to keep the middle of a recording.",
    "tips": [
      {
        "title": "Need to cut off the edges of the picture?",
        "text": "Use Resize / Canvas to change the frame shape. The handles in Trim Video change when the clip starts and stops."
      }
    ],
    "faq": [
      {
        "question": "Why do the handles look almost on top of each other?",
        "answer": "The bar represents the whole recording. Six seconds occupy only a small part of the 02:26 video shown here. Read the times beside Trim Range to check exactly which part you selected."
      },
      {
        "question": "Can I cut a recording into equal parts?",
        "answer": "Yes. Even Split divides the recording into separate clips and requires VIP. For a single clip, choose Select Segment."
      }
    ],
    "steps": [
      {
        "title": "Open Trim Video in Process",
        "text": "In ClipDock, open the Process tab and tap Trim Video. Have the original video ready in Photos or Files."
      },
      {
        "title": "Find the original recording",
        "text": "Tap Choose from Photos or Choose from Files. If you’ve already cut a shorter copy, check the length to make sure you picked the full recording."
      },
      {
        "title": "Choose the trim mode and time range",
        "text": "Choose Select Segment under Trim Mode. Drag the left handle to the start and the right handle to the end.",
        "sections": [
          {
            "title": "Read the three times",
            "text": "In the screenshot, 00:00 is the start and 00:06 is the end. The last number is the duration, also 00:06. The sentence above Start Processing repeats the range."
          },
          {
            "title": "Check the source length",
            "text": "The 02:26 below the preview is the length of the original recording. You can keep just the opening six seconds even though the preview still shows the full length."
          },
          {
            "title": "Even Split* divides the whole video",
            "text": "Use this VIP option when you want a series of equal parts. It divides the entire recording."
          }
        ]
      },
      {
        "title": "Play both ends of the cut",
        "text": "Tap Start Processing and listen to the first and last words in the result. If a word gets cut off, go back to the original and move that handle a little farther out.",
        "sections": [
          {
            "title": "Save your clip",
            "text": "Tap Save to Photos to add the shorter clip to your library. Allow access if prompted, then check the new clip’s length."
          },
          {
            "title": "Use the cut in another edit",
            "text": "Tap Keep Processing to open the shorter clip in another tool. For example, choose Extract Audio to keep just the sound from that passage."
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
          "text": "Suppose the passage you want starts ten seconds in and ends at sixteen seconds. Set the handles to 00:10 and 00:16. That gives you six seconds, the same length as the opening clip in the screenshots."
        },
        {
          "title": "Removing a section from the middle takes two clips",
          "text": "Export the part before the unwanted section. Go back to the original and export the part after it. In Stitch Videos, pick the earlier clip first and add the later one.",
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
    "description": "Join videos on iPhone or iPad with ClipDock. Choose the opening shot, arrange the remaining clips and check each cut for changes in framing or sound.",
    "intro": "Arrange the clips in playback order. If one is vertical and the next is horizontal, preview the cut and check what happens to the edges of the frame.",
    "overview": {
      "title": "Mixing portrait and landscape clips",
      "sections": [
        {
          "title": "Start with the opening shot",
          "text": "The first clip sets the frame for the joined video. It also stays at the top. You can reorder the other clips with arrows."
        },
        {
          "title": "What happens to a vertical clip?",
          "text": "If the first clip is horizontal, ClipDock fits a vertical clip into that wide frame and centers it. Expect space on both sides. To control how that space looks, prepare the clips in Resize / Canvas first.",
          "link": {
            "label": "Match aspect ratios first with Resize / Canvas",
            "href": "/articles/resize-video-iphone/"
          }
        },
        {
          "title": "Listen across each cut",
          "text": "Stitch Videos plays the clips back to back with their existing sound. Play a few seconds on either side of a cut to catch a sudden change in volume or a word split between takes."
        },
        {
          "title": "Remove pauses before you join",
          "text": "If one recording ends with a long pause and the next starts with one, both pauses will play. Trim each clip to the action you need.",
          "link": {
            "label": "Trim individual clips before joining",
            "href": "/articles/trim-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "The picture changes size between shots",
        "text": "Check the shape of the first clip. A wide opening title can make every later portrait shot appear small. If you want a vertical final video, prepare that title on a portrait canvas first."
      },
      {
        "title": "The added clips disappeared after Quick Edit",
        "text": "In the version shown, tapping the magic wand and returning from Quick Edit reset the list. Make edits to the first clip before adding the others, then check the list again."
      }
    ],
    "faq": [
      {
        "question": "Why does “2 clips added” give me three clips?",
        "answer": "The counter only includes videos you picked with Add Video. The opening clip is already in place."
      },
      {
        "question": "Why is the up arrow gray beside Clip 2?",
        "answer": "Clip 2 is already first in the list of added clips. To put it before the opening shot, go back and select it as your first video."
      },
      {
        "question": "Can I add a fade or background music here?",
        "answer": "Stitch Videos makes a direct cut between each pair of clips. To add fades or music, open the joined video in an editor with those controls."
      },
      {
        "question": "I tapped Done. Where’s the joined video?",
        "answer": "Tap the clock icon in Process to open Export History. Open the joined video and tap Save to Photos to add it to your library."
      }
    ],
    "steps": [
      {
        "title": "Open Stitch Videos in Process",
        "text": "Switch to ClipDock’s Process tab at the bottom and tap Stitch Videos. Stitching runs locally on your iPhone or iPad."
      },
      {
        "title": "Choose the opening shot",
        "text": "Tap Choose from Photos or Choose from Files. Pick the clip that should play first.",
        "sections": [
          {
            "title": "Check the take",
            "text": "Tap Play to confirm the opening. The 02:26 below the preview is the length of this clip alone."
          },
          {
            "title": "Check the frame",
            "text": "The first clip here is 640×338, a wide frame. Stitch Videos has no separate resolution picker."
          },
          {
            "title": "Look for Add Video",
            "text": "The counter starts at 0 clips added. You’ll need at least one more clip to start stitching."
          }
        ]
      },
      {
        "title": "Add the remaining clips",
        "text": "Under Processing Options, tap Add Video. The Select Videos to Stitch menu lets you choose where to look.",
        "sections": [
          {
            "title": "Mix sources",
            "text": "Choose from Downloads opens videos saved in ClipDock. To add a camera recording as well, tap Add Video again and select Choose from Photos."
          },
          {
            "title": "Choose several clips in Photos",
            "text": "Tap the thumbnails in order and confirm your selection. Check that you haven’t included the opening shot a second time."
          }
        ]
      },
      {
        "title": "Arrange the list",
        "text": "Read the rows from top to bottom. The screenshot shows Clip 2 at 05:11 followed by Clip 3 at 04:10.",
        "sections": [
          {
            "title": "Swap two shots",
            "text": "Tap the down arrow beside Clip 2 to move it below Clip 3. Check the thumbnails to confirm the new order."
          },
          {
            "title": "Change the opening shot",
            "text": "If the wrong clip is in the large preview, return to Select Video, pick the opening shot and add the others again."
          },
          {
            "title": "Remove a duplicate",
            "text": "If two thumbnails look alike, compare the filenames and durations. Tap the red trash icon beside the extra row."
          }
        ]
      },
      {
        "title": "Join the clips",
        "text": "Tap Start Processing. The percentage in the progress window shows how much of the export is complete.",
        "sections": [
          {
            "title": "Get a completion alert",
            "text": "For a longer video, turn on Notify me when complete and allow notifications if asked. If you switch apps, ClipDock will try to continue in the background."
          },
          {
            "title": "Stop the export",
            "text": "Cancel stops the export. If you just need to leave the app for a moment, switch apps without tapping it."
          }
        ]
      },
      {
        "title": "Check the cuts and save",
        "text": "In the order shown in step 4, the first cut is around 02:26 and the second around 07:37. Play across both points and check the framing and sound.",
        "sections": [
          {
            "title": "Read the final duration",
            "text": "The three displayed lengths add up to 11:47. The result player shows 11:46. Use the clip times to locate the cuts and the finished file to check the total length."
          },
          {
            "title": "Save a copy to Photos",
            "text": "Tap Save to Photos and allow access if asked. Look for the joined video in your library after the confirmation."
          },
          {
            "title": "Send the file or edit it again",
            "text": "Use Share File to send the video to another app. If it’s too large to share, tap Keep Processing and choose Transcode Video."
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
    "title": "How to change a video’s aspect ratio on iPhone and iPad",
    "description": "Fit a wide video into a square or vertical frame on iPhone or iPad. Choose whether to keep the edges or crop them to fill the canvas.",
    "intro": "To make a square post from a wide video, choose 1:1 in Resize / Canvas. Fit keeps the full picture with space above and below. Fill crops the sides to cover the square.",
    "tips": [
      {
        "title": "A caption disappears partway through",
        "text": "Check a frame with the longest line of text. If Fill cuts off the first or last words, switch to Fit and check the same line again."
      }
    ],
    "faq": [
      {
        "question": "Does changing the ratio stretch the picture?",
        "answer": "Both Fit and Fill keep the original proportions. Fit leaves space around the picture when the shapes differ. Fill zooms in until the picture covers the canvas."
      },
      {
        "question": "How do I change pixel resolution?",
        "answer": "Open Transcode Video and look under Resolution. Canvas Ratio sets the shape of the frame."
      }
    ],
    "steps": [
      {
        "title": "Open Resize / Canvas in Process",
        "text": "In ClipDock’s Process tab, tap Resize / Canvas. You’ll choose the shape first and then decide how much of the image to keep."
      },
      {
        "title": "Choose the original video",
        "text": "Tap Choose from Photos or Choose from Files. Look for a shot with a person or a caption near one edge so you can judge how much of the picture you’ll keep."
      },
      {
        "title": "Choose the canvas ratio",
        "text": "Under Canvas Ratio, tap 1:1 for the square shown here. The preview above shows how your picture sits inside the canvas.",
        "sections": [
          {
            "title": "Original, 16:9, 9:16, 1:1, 4:3, and 3:4",
            "text": "Choose Original to keep the source shape. For a wide frame try 16:9 or 4:3. For an upright frame try 9:16 or 3:4."
          },
          {
            "title": "Background Color*",
            "text": "The default is black (#000000). With Fit, this color shows in the space the picture leaves around it. Changing the color requires VIP."
          }
        ]
      },
      {
        "title": "Choose Fit, Fill, or another layout",
        "text": "Tap Layout. Select a mode, return to the preview and check the frame before tapping Start Processing.",
        "sections": [
          {
            "title": "Fit keeps the whole picture",
            "text": "Try Fit for a group shot. Even the people at the far left and right should remain in view."
          },
          {
            "title": "Fill covers the canvas",
            "text": "Try Fill if your subject stays near the center. Play through any movement toward the edges before deciding."
          },
          {
            "title": "Starred blur and multi-panel layouts",
            "text": "The starred layouts require VIP. Blur adds a blurred background. Double and Triple arrange multiple copies of the picture."
          }
        ]
      },
      {
        "title": "Check the new frame in motion",
        "text": "Play the result through a scene change. In the example, the view shifts from the sea to people outdoors. Check both shots before saving.",
        "sections": [
          {
            "title": "Keep the square version",
            "text": "Tap Save to Photos and allow access if asked. Check that the new video is square and that the background looks the way you intended."
          },
          {
            "title": "Try another layout",
            "text": "To compare Fit with Fill, start again with the original wide video. If you use Keep Processing on the square copy, the borders are already part of that picture."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example exported a 1:1 canvas using Fit and a black background. Paid blur and multi-panel modes were not export-tested.",
    "overview": {
      "title": "Fill the screen or keep the edges?",
      "sections": [
        {
          "title": "Choose the shape for your post",
          "text": "A square uses 1:1. A tall, full-screen post may call for 9:16. If you’ve been given a file size limit or a resolution instead, check the settings in Transcode Video.",
          "link": {
            "label": "Change format, resolution, or file size",
            "href": "/articles/transcode-video-iphone/"
          }
        },
        {
          "title": "How much would a square crop remove?",
          "text": "The source is 640×338. With Fill, a centered square would keep the middle 338 pixels across and crop 151 pixels from each side. Use Fit if you need those edges."
        },
        {
          "title": "What the square looks like with Fit",
          "text": "The screenshots show Fit. The wide picture sits in the middle of the square with black above and below. The surrounding player is wider than the square, which can make the borders hard to judge."
        },
        {
          "title": "If the picture is sideways",
          "text": "Rotate the picture first. Once the subject is upright, you can decide whether the frame still needs a different shape.",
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
    "description": "Fix a sideways or upside-down clip on iPhone or iPad. Choose the right direction from the preview and save a rotated copy locally in ClipDock.",
    "intro": "Look at the top of the subject’s head. If it points left, rotate the frame 90° to the right. If it points right, turn the frame to the left. If it points down, choose 180°.",
    "overview": {
      "title": "Which way should the frame turn?",
      "sections": [
        {
          "title": "For a clip already in Photos",
          "text": "Open Edit → Crop in Photos for a quick turn. To work with a recording from Files or a ClipDock download, open Process → Rotate Video in ClipDock."
        },
        {
          "title": "If the picture is upright but the letters run backward",
          "text": "Use H Flip in Mirror Video to swap left and right. Rotating an upright scene will tip the people and the lettering together.",
          "link": {
            "label": "Flip backward text with Mirror Video",
            "href": "/articles/mirror-video-iphone/"
          }
        },
        {
          "title": "If the picture needs to fit a vertical post",
          "text": "A quarter turn also turns the subject. To keep the horizon level and put a wide shot in a tall frame, choose a 9:16 canvas instead.",
          "link": {
            "label": "Fit a wide shot into a vertical frame",
            "href": "/articles/resize-video-iphone/"
          }
        },
        {
          "title": "Keep the original",
          "text": "ClipDock creates a separate rotated copy. If you choose the wrong direction, start again from the original so you only need one turn."
        }
      ]
    },
    "tips": [
      {
        "title": "The sky is on the right in the preview",
        "text": "In the screenshot, Rotate Right 90 puts the sky on the right and the sea on the left. That shows what a clockwise turn does. To correct a source that already looks like this, choose Rotate Left 90."
      }
    ],
    "faq": [
      {
        "question": "What if the phone turned halfway through a recording?",
        "answer": "A rotation applies to the whole clip. Use Trim Video to separate the sections, rotate the part that needs it, then join the clips in order with Stitch Videos."
      },
      {
        "question": "Does rotating a video alter its length or cut off the sides?",
        "answer": "Rotate Video turns the whole frame and keeps the original duration. A quarter turn swaps width and height."
      }
    ],
    "steps": [
      {
        "title": "Open Rotate Video in Process",
        "text": "Switch to ClipDock’s Process tab and tap Rotate Video. All rotation runs offline on your iPhone or iPad."
      },
      {
        "title": "Load the sideways or upside-down clip",
        "text": "Tap Choose from Photos or Choose from Files. Check which edge of the original picture should be at the top."
      },
      {
        "title": "Select Rotate Right 90, 180, or Rotate Left 90",
        "text": "Under Rotation, tap a direction and watch the preview. Use a face, doorway or horizon to judge the result.",
        "sections": [
          {
            "title": "Choose the direction",
            "text": "Rotate Right 90 brings the left edge to the top. Rotate Left 90 brings the right edge up. Use 180 if the bottom edge should be at the top."
          },
          {
            "title": "Check the dark margins",
            "text": "A tall picture can leave space on both sides in the wide preview. To see whether a border is part of the video, open the exported file in Photos and compare its edges with the original."
          }
        ]
      },
      {
        "title": "Play the rotated copy",
        "text": "Tap Start Processing. Check that people are upright and the horizon stays level throughout the clip.",
        "sections": [
          {
            "title": "Save or share",
            "text": "Tap Save to Photos to keep the rotated copy. Allow access if prompted. To send the video to another app, tap Share File."
          },
          {
            "title": "Continue editing",
            "text": "If the video needs a shorter opening, tap Keep Processing and choose Trim Video. Done closes the preview without adding a copy to Photos."
          }
        ]
      }
    ],
    "exampleNote": "Screenshots use the English app interface on an iPhone 17 Pro Max simulator running iOS 26.0. Example settings and access limits refer to that version. The example rotated a roughly six-second clip 90 degrees right; the change appeared in the preview and export."
  },
  "mirror-video-iphone": {
    "title": "How to flip a video horizontally or vertically on iPhone",
    "description": "Flip a video in Photos or ClipDock on iPhone. Follow one corner of the frame to tell a horizontal flip, a vertical flip and a 180° turn apart.",
    "intro": "To fix backward lettering in a selfie, try a horizontal flip in Photos or H Flip in ClipDock. To swap the sky and ground while keeping the left and right sides in place, use V Flip.",
    "tips": [
      {
        "title": "The sign looks right but the subtitles are backward",
        "text": "A flip changes everything in the picture. If you still have the uncaptioned recording, flip it first and add the subtitles afterward."
      }
    ],
    "faq": [
      {
        "question": "How do I tell a vertical flip from a half turn?",
        "answer": "Imagine a logo in the top left. V Flip moves it to the bottom left. A 180° turn moves it to the bottom right."
      },
      {
        "question": "Does mirroring play the action backward?",
        "answer": "No. The video still plays from start to finish. To change the order of the action, use Reverse Video."
      }
    ],
    "steps": [
      {
        "title": "Open Mirror Video in Process",
        "text": "Open the Process tab in ClipDock and tap Mirror Video."
      },
      {
        "title": "Find a reference point",
        "text": "Tap Choose from Photos or Choose from Files. Pick a video with a recognizable detail near one edge, such as a doorway on the left."
      },
      {
        "title": "Preview the mirror effect",
        "text": "The example uses H Flip. The sun sits near the center, so the clouds on the right are an easier reference. Compare them with the same frame in the original."
      },
      {
        "title": "Choose Mirror Mode",
        "text": "Tap Mirror Mode, select an option and check the preview. Tap Start Processing when the picture faces the way you want.",
        "sections": [
          {
            "title": "H Flip, V Flip, and 180",
            "text": "H Flip swaps the sides. V Flip swaps the top and bottom. Choose 180 to change both at once."
          },
          {
            "title": "Side Sym*, Top Sym*, and Center Sym*",
            "text": "These VIP modes repeat part of the picture. For example, Side Sym reflects the left half into the right half."
          }
        ]
      },
      {
        "title": "Compare the same frame",
        "text": "Pause the result at a moment you remember from the original. A doorway on the left should now be on the right after H Flip.",
        "sections": [
          {
            "title": "Save the flipped copy",
            "text": "Check a frame with a sign or a logo. If it reads the way you intended, tap Save to Photos and allow access if asked."
          },
          {
            "title": "If you flipped the wrong way",
            "text": "Open the original and choose the other mode. Applying V Flip to a copy you’ve already flipped horizontally gives you a half turn."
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
          "text": "Open the video in Photos, tap Edit, choose Crop and tap the Flip icon. Tap Done to keep the change.",
          "link": {
            "label": "Apple’s guide to flipping photos and videos",
            "href": "https://support.apple.com/guide/iphone/iph0f3ebb1dd/ios"
          }
        },
        {
          "title": "Horizontal or vertical flip in ClipDock",
          "text": "Open Process → Mirror Video and choose a mode. Try H Flip for a reflection in a shop window or V Flip for a reflection in water."
        },
        {
          "title": "A sideways subject needs a turn",
          "text": "If the top of someone’s head points to a side of the frame, a flip can move it to the opposite side. Use a quarter turn to bring it to the top.",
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
    "description": "Play a video backward locally on iPhone or iPad with ClipDock. Mute the sound, keep it playing forward or reverse the order of the audio.",
    "intro": "Play the last few seconds of your original clip first. That’s where the reversed video will start. Then decide whether you want the sound to change direction too.",
    "overview": {
      "title": "Choose what happens to the sound",
      "sections": [
        {
          "title": "Keep a spoken explanation clear",
          "text": "With Keep Audio, narration plays forward while the picture runs backward. If the speaker points to something on screen, check that the words still make sense with the new timing."
        },
        {
          "title": "Isolate one action",
          "text": "For a splash, start just before the object hits the water and stop when the ripples settle. Trim that passage before reversing so the action is easy to follow.",
          "link": {
            "label": "Trim the clip before reversing it",
            "href": "/articles/trim-video-iphone/"
          }
        },
        {
          "title": "Listen for a distinct sound",
          "text": "Suppose you clap once near the start of a recording. Keep Audio leaves the clap near the start. Reverse Audio plays short sections of audio in reverse order, moving the clap toward the end. The screenshots show only the muted version."
        },
        {
          "title": "If the picture faces the wrong way",
          "text": "Reversing changes when something happens. To move something from the left side of the picture to the right, flip the frame.",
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
        "text": "If you lowered the phone before you stopped recording, trim that part off the original and reverse the shorter clip."
      }
    ],
    "faq": [
      {
        "question": "How can I tell whether the video reversed?",
        "answer": "Compare the opening frames in steps 3 and 4. The source starts at sea and the result starts with people outdoors. Play your own clip through a recognizable movement to check its direction."
      },
      {
        "question": "Why does my reversed video have no sound?",
        "answer": "Look under Sound. If Mute was selected, go back to the original and choose an audio option. Check that the source itself has sound before exporting again."
      }
    ],
    "steps": [
      {
        "title": "Open Reverse Video in Process",
        "text": "Open the Process tab in ClipDock and choose Reverse Video. Everything runs offline on your iPhone or iPad."
      },
      {
        "title": "Pick a clip from Photos or Files",
        "text": "Tap Choose from Photos or Choose from Files. If you trimmed the recording first, check the duration so you pick the shorter copy."
      },
      {
        "title": "Choose a sound setting",
        "text": "Under Sound, pick Mute, Keep Audio, or Reverse Audio, then tap Start Processing. The example uses Mute.",
        "sections": [
          {
            "title": "For a silent rewind",
            "text": "Choose Mute if the movement is all you need or you plan to add a voiceover later."
          },
          {
            "title": "For a clip with sound",
            "text": "Try Keep Audio for narration or Reverse Audio for a sound effect. Listen for abrupt changes, especially in speech."
          }
        ]
      },
      {
        "title": "Check the first frame and save your reversed clip",
        "text": "Play the result and compare the first shot with the end of the original. If you kept the sound, listen for any distracting mismatch with the action.",
        "sections": [
          {
            "title": "Save to your Photos library",
            "text": "Tap Save to Photos and allow access if prompted. The reversed clip saves as a separate video."
          },
          {
            "title": "Make a loop or send the video",
            "text": "For a silent loop, tap Keep Processing and choose Video to GIF. To send the video as it is, tap Share File."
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
    "description": "Extract the sound from a video on iPhone or iPad with ClipDock. Save the M4A file to Files, listen back and find it again if you already tapped Done.",
    "intro": "Play the original video and listen for the part you want. ClipDock starts extracting as soon as you select a video. To hear the result, use Share File → Save to Files and open the .m4a file there.",
    "overview": {
      "title": "Choose the recording before you start",
      "sections": [
        {
          "title": "Keep the whole soundtrack",
          "text": "Extract Audio takes the sound from the full video. If the recording mixes speech and background music, the audio file will contain both."
        },
        {
          "title": "Check which copy you’re using",
          "text": "If you have an original and a muted edit, play both at the same point. Choose the one where you can hear the sound you want."
        },
        {
          "title": "Keep just one line",
          "text": "For one quote from a long interview, use Trim Video first. Leave a little room on each side of the sentence, then select the shorter clip in Extract Audio.",
          "link": {
            "label": "Trim the video to a single passage",
            "href": "/articles/trim-video-iphone/"
          }
        },
        {
          "title": "Start from a link",
          "text": "Extract Audio works on local files already on your device. If you have permission to save an online video, download it first and choose the finished video in ClipDock.",
          "link": {
            "label": "Download a YouTube video to your device first",
            "href": "/articles/download-youtube-video-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "ClipDock says the video has no extractable audio track",
        "text": "Try the original recording. A silent copy may have no audio track at all. If extraction succeeds but you hear silence, compare the same passage in the source and the saved M4A with the volume up."
      },
      {
        "title": "The downloaded videos list is empty",
        "text": "The message in step 2 refers to ClipDock downloads. The Photos and Files buttons above it still let you choose a recording."
      }
    ],
    "faq": [
      {
        "question": "Can I export MP3 or WAV?",
        "answer": "Extract Audio creates an M4A file. If your editor needs MP3 or WAV, convert the audio file before importing it. Changing the filename alone won’t convert it."
      },
      {
        "question": "Why is there no Save to Photos button on the result screen?",
        "answer": "The result is an audio file. Use Share File to save it in Files or send it to an app that accepts M4A."
      },
      {
        "question": "I tapped Done. Do I have to extract the audio again?",
        "answer": "Open Process and tap the clock icon at the top right for Export History. If the .m4a file is still there, tap its entry and choose Share File."
      }
    ],
    "steps": [
      {
        "title": "Open Extract Audio in Process",
        "text": "Switch to ClipDock’s Process tab and tap Extract Audio."
      },
      {
        "title": "Select the video from Photos or Files",
        "text": "Tap Choose from Photos or Choose from Files. Once you confirm the video, extraction starts without a separate Start button."
      },
      {
        "title": "Tap Share File",
        "text": "The Processing Complete dialog shows the filename ending in .m4a. Tap Share File to open the iOS share sheet. Done closes the dialog."
      },
      {
        "title": "Save to Files and listen back",
        "text": "Tap Save to Files, shown with a folder icon here. The share sheet uses your device language. Choose a folder, save the file and open it in Files. Listen to the beginning and end to check the cut."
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
