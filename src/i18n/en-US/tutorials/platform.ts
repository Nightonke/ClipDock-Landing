import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "download-tiktok-video-iphone": {
    "title": "How to save TikTok, Instagram, Facebook and X (Twitter) videos on iPhone",
    "description": "Copy a link from X, Instagram Reels, TikTok or Facebook, preview the file in ClipDock and save it to iPhone Photos.",
    "intro": "Start on the post itself. On Instagram, look for the paper plane. On TikTok, use the share arrow beside the video. Copy the link to a post you own or have permission to save.",
    "overview": {
      "title": "Where to find the link",
      "sections": [
        {
          "title": "Twitter (X)",
          "text": "For a quoted video, open the original post. Tap Share, then Copy Link. In this screenshot it’s at the lower left. The Set up button in the middle is for X Chat.",
          "illustration": {
            "id": "x-copy-orange",
            "label": "See the share menu in X"
          }
        },
        {
          "title": "Instagram Reels",
          "text": "Tap the paper plane on the Reel, then Copy link. If the address opens a profile, return to the Reel and share it from there.",
          "illustration": {
            "id": "instagram-copy-orange",
            "label": "Find Copy link on a Reel"
          }
        },
        {
          "title": "Facebook",
          "text": "Open the video or Reel and tap Share → Copy link. In this example the 1080p file is WebM. If Photos won’t accept it, try the 720p MP4.",
          "illustration": {
            "id": "facebook-select-quality",
            "label": "Compare the Facebook file formats"
          }
        },
        {
          "title": "TikTok",
          "text": "Tap the share arrow on the right of the video and choose Copy link. The screenshots below show where to find Save to Photos for this clip."
        }
      ]
    },
    "tips": [
      {
        "title": "No video appears after extraction",
        "text": "Open the original post and copy a fresh link. A private, expired or region-restricted post may be unavailable."
      }
    ],
    "faq": [
      {
        "question": "Why is the video in Done but missing from Photos?",
        "answer": "Done confirms the download in ClipDock. If saving to Photos fails, check photo permissions and the file format. For the Facebook example above, try the MP4 option."
      },
      {
        "question": "How do I save several posts from one account?",
        "answer": "If you see Batch in Extract, paste the creator’s profile link there. Tap Load list and select the posts you have permission to keep."
      }
    ],
    "steps": [
      {
        "title": "Copy the post link",
        "text": "Open the video you want and use its share menu. In the TikTok example, tap Copy link."
      },
      {
        "title": "Paste the post link in ClipDock",
        "text": "Open Extract and choose Video if you see tabs. Paste the link and tap Extract. Compare the formats offered for this post and tap Download."
      },
      {
        "title": "Check the queue",
        "text": "Open Manager → Active to follow the transfer. When the file moves to Done, tap its title."
      },
      {
        "title": "Save the file to Photos",
        "text": "Tap Save to Photos below the video and allow ClipDock to add it to your library. If it saved automatically, open Photos to check the copy."
      }
    ],
    "exampleNote": "The screenshots illustrate the TikTok workflow with English app controls. Source content may use another language. They show the save action, not a completed Photos save. Available media, formats, and quality depend on your link."
  },
  "download-douyin-video-iphone": {
    "title": "How to download Douyin videos to Photos on iPhone",
    "description": "Download a Douyin video with ClipDock on iPhone or iPad: copy its link, choose available media, and save it to Photos.",
    "intro": "Copy the share link for the Douyin video you want to save, paste it into ClipDock, and choose the available media to download.",
    "tips": [
      {
        "title": "The link opens, but no media is found",
        "text": "Confirm that the video is still publicly accessible, then copy its share link again. Sign-in requirements, regional restrictions, and changes to the source page can affect extraction. Repeated retries may not resolve a source restriction."
      }
    ],
    "faq": [
      {
        "question": "Why is a completed download missing from Photos?",
        "answer": "Done means the file has downloaded into ClipDock. Enable Auto-Save Completed Downloads to Photos in Download Settings for automatic saving, or tap Save to Photos yourself. If it is missing from Photos, check permissions and any save errors."
      },
      {
        "question": "Why does the screenshot show a TikTok link?",
        "answer": "The images illustrate the app controls with a TikTok link. To download from Douyin, paste the share link for your Douyin video and check the media returned by extraction."
      }
    ],
    "steps": [
      {
        "title": "Copy the video’s share link",
        "text": "Open the video in Douyin and copy its link from the share menu. Use the video’s link rather than the creator’s profile."
      },
      {
        "title": "Submit the Douyin link to ClipDock",
        "text": "Open Extract → Video in ClipDock. Tap Paste under Extract from Link, or check the link if it was filled from the clipboard. Confirm that it points to your Douyin video, then tap Extract."
      },
      {
        "title": "Check download progress",
        "text": "Tap View Task or open Manager to check download progress, speed, and time remaining. Wait for the task to finish before opening the file."
      },
      {
        "title": "Preview and save to Photos",
        "text": "Open the video in Manager’s Done list and check its picture and sound. If it has not been saved automatically, tap Save to Photos and allow access if prompted. Open Photos to check the saved copy."
      }
    ],
    "exampleNote": "The TikTok screenshots illustrate the app controls only. Their platform, URLs, media, and counts do not represent a Douyin download. They show the save action, not a completed Photos save.",
    "screenshotNotice": "TikTok example of shared controls. The pictured account and counts are not Douyin results."
  },
  "download-facebook-video-iphone": {
    "title": "How to download Facebook videos and Reels on iPhone and iPad",
    "description": "Save public Facebook videos and Reels you own or have permission to keep onto iPhone or iPad with ClipDock. Compare 1080p WEBM vs. 720p MP4 for Apple Photos, then export.",
    "intro": "Facebook’s built-in Save button only bookmarks posts inside your account, leaving no playable file in Apple Photos when a Reel is deleted or you go offline. Paste a public Facebook video or Reel link into ClipDock to inspect the returned resolutions and formats—including whether an HD stream is WEBM or Photos-ready MP4—before downloading locally.",
    "overview": {
      "title": "Before you download: Facebook Reels access, WEBM vs. MP4, and Photos export",
      "sections": [
        {
          "title": "Public Reels and videos vs. private groups and friends-only posts",
          "text": "ClipDock extracts media from public Facebook video and Reel share URLs without bypassing login walls. Posts restricted to friends, private groups, or signed-in viewers will not return a downloadable stream even if they play inside your logged-in Facebook app."
        },
        {
          "title": "1080p WEBM vs. 720p/360p MP4 compatibility with Apple Photos",
          "text": "On Facebook Reels, the highest resolution is not always packaged as MP4. In the tested example below, 1080p (~9.6 MB) arrives as .webm, whereas 720p (~6.8 MB) and 360p (~909 KB) arrive as .mp4. Because Apple Photos natively imports MP4 rather than WEBM, pick 720p MP4 when you want a one-tap Save to Photos—or download 1080p WEBM and convert it locally afterward.",
          "link": {
            "label": "Convert WEBM or resize MP4 locally with Transcode Video",
            "href": "/articles/transcode-video-iphone/"
          }
        },
        {
          "title": "Should you enable Set this quality as default?",
          "text": "When a platform mixes containers like .webm and .mp4 across resolutions, leaving Set this quality as default and don’t ask again turned off lets you verify the file extension and estimated size on every link before committing to the download."
        },
        {
          "title": "Downloading to Manager vs. saving to Photos (or keeping audio only)",
          "text": "Every finished download lands in ClipDock’s local Manager first so you can check playback and sound before exporting to Apple Photos or Files. If you only want the soundtrack from a downloaded clip, you can extract an M4A track right inside ClipDock.",
          "link": {
            "label": "Extract M4A audio from a saved video",
            "href": "/articles/extract-audio-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Extraction returns no downloadable video",
        "text": "Verify that the Facebook video or Reel is set to Public and plays in a logged-out browser, and make sure you tapped Share → Copy link on the post itself rather than copying a page or profile URL. Private-group, friends-only, and deleted posts cannot be fetched by retrying."
      }
    ],
    "faq": [
      {
        "question": "Does this workflow work for both Facebook Reels and regular videos?",
        "answer": "Yes. The example screenshots show a Facebook Reel, and the same Share → Copy link flow works for standard public Facebook Watch and feed video posts. Available resolutions and file formats depend on each post."
      },
      {
        "question": "Should I choose 1080p WEBM or 720p MP4 for iPhone Photos?",
        "answer": "Pick 720p MP4 (or 360p MP4 for lightweight sharing) when you want direct compatibility with Apple Photos, iMessage, and iOS editors. Pick 1080p WEBM only if you plan to play it in Files/a compatible player or convert it to MP4 afterward—and note that 1080p/720p/360p choices vary by video."
      },
      {
        "question": "Why is my completed Facebook download missing from Apple Photos?",
        "answer": "Reaching Done only means the file finished downloading inside ClipDock’s Manager. Preview the clip and tap Save to Photos (or turn on Auto-Save Completed Downloads to Photos in Download Settings), confirm iOS Photos permission is granted, and verify you chose an MP4 stream supported by Photos."
      }
    ],
    "steps": [
      {
        "title": "Copy the public Facebook video or Reel link",
        "text": "Open the Facebook video or Reel you are authorized to save, tap Share, and choose Copy link. Make sure you are sharing the individual post rather than the creator’s page URL."
      },
      {
        "title": "Paste the URL into Extract → Video",
        "text": "Open ClipDock to Extract → Video, tap Paste under Extract from Link (or inspect the clipboard-filled URL), confirm it points to your Facebook post, and tap Extract."
      },
      {
        "title": "Compare resolution, format, and size in Select Quality",
        "text": "Review the thumbnail alongside each returned stream—for instance, the Reel example offers 1080p WEBM (~9.6 MB), 720p MP4 (~6.8 MB), and 360p MP4 (~909 KB)—select your option, and tap Download.",
        "sections": [
          {
            "title": "Weigh detail against estimated file size",
            "text": "Higher resolutions keep finer detail for full-screen viewing or editing, while smaller options download faster and take less storage. Listed file sizes are estimates rather than exact final byte counts."
          },
          {
            "title": "Choose MP4 for Photos vs. WEBM for max source resolution",
            "text": "In this example, 1080p is .webm while 720p and 360p are .mp4. Because resolution and container format are independent, choose an MP4 option when saving directly to Apple Photos or sharing in apps that reject WEBM."
          },
          {
            "title": "Keep the default-quality toggle off for mixed formats",
            "text": "Enabling Set this quality as default and don’t ask again skips Select Quality on future downloads. Leave it switched off if you want to check whether a stream is MP4 or WEBM each time."
          }
        ]
      },
      {
        "title": "Monitor transfer progress in Manager",
        "text": "Tap View Task or open Manager’s Active tab to watch download percentage, speed, and remaining time until the task moves to Done."
      },
      {
        "title": "Preview playback and export to Apple Photos",
        "text": "Open the finished file under Manager’s Done tab to verify picture and audio, then tap Save to Photos (granting Photos access on first run) and confirm it appears in your library.",
        "sections": [
          {
            "title": "Downloading into ClipDock vs. saving to Photos",
            "text": "Done confirms the file is stored locally inside ClipDock, not automatically in your Camera Roll unless Auto-Save Completed Downloads to Photos is turned on in Download Settings. If a saved MP4 does not show up in Photos, check iOS Photos permissions and any export error prompt."
          }
        ]
      }
    ],
    "exampleNote": "The screenshots illustrate the Facebook workflow with English app controls. Source content may use another language. They show the save action, not a completed Photos save. Available media, formats, and quality depend on your link."
  },
  "download-xiaohongshu-video-iphone": {
    "title": "How to download Xiaohongshu (RedNote) videos on iPhone and iPad",
    "description": "Save a Xiaohongshu (RedNote) video to Photos on iPhone or iPad. Paste the full share message into ClipDock and match the preview to the post.",
    "intro": "The text you copy from Xiaohongshu (RedNote) can include a caption and a short link. Paste the whole message into ClipDock. You can check the source link under the finished video before saving it to Photos.",
    "overview": {
      "title": "How to recognize the right video",
      "sections": [
        {
          "title": "Match the picture and duration",
          "text": "The preview in step 4 shows a car on a tree-lined road. The clip runs for 31 seconds and the file size is 4.06 MB."
        },
        {
          "title": "Compare the links",
          "text": "Look for Source Link below the file size. The example uses the short domain xhslink.cn. Compare the rest of the address with the one in your share message."
        }
      ]
    },
    "tips": [
      {
        "title": "The share message opens the wrong post",
        "text": "Copy a fresh link from the individual post and check it in the browser. An expired link or a post with restricted access may not load."
      }
    ],
    "faq": [
      {
        "question": "Can I paste just the URL?",
        "answer": "Yes. The complete short URL works on its own or with the surrounding caption."
      },
      {
        "question": "What does 1/2 mean above the video?",
        "answer": "You’re looking at the first of two files in the current Manager list. They may come from different posts. Tap the arrow to see the next file and its Source Link."
      },
      {
        "question": "Why is the file in Done but missing from Photos?",
        "answer": "Open the file in Done and tap Save to Photos. If saving fails, check Photos access for ClipDock in Settings."
      }
    ],
    "steps": [
      {
        "title": "Copy the post in Xiaohongshu",
        "text": "Open a post you have permission to save. Tap Share, then Copy link."
      },
      {
        "title": "Paste the message in Extract",
        "text": "Look for Extract from Link. If you see tabs, choose Video. Tap Paste unless the caption and short link are already there, then tap Extract.",
        "sections": [
          {
            "title": "Keep the short link intact",
            "text": "In the screenshot, only part of the address fits in the field. Copy the original share message so the address includes everything after the domain."
          }
        ]
      },
      {
        "title": "Follow the task in Manager",
        "text": "Open View Task or go to Manager → Active. Wait for the file to appear in Done."
      },
      {
        "title": "Save the matching video",
        "text": "Open the video in Done. Look below the playback controls for the RedNote link. Once you’ve found the right clip, tap Save to Photos.",
        "sections": [
          {
            "title": "If the picture doesn’t match",
            "text": "Check the title and Source Link before you save. If neither preview matches your post, copy the link again from the post itself."
          },
          {
            "title": "Check for an existing copy",
            "text": "If automatic saving is on, look in Photos first to avoid saving the same clip twice."
          }
        ]
      }
    ],
    "exampleNote": "The screenshots illustrate the Xiaohongshu workflow with English app controls. Source content may use another language. They show the save action, not a completed Photos save. Available media, formats, and quality depend on your link. Contact avatars and usernames in the sharing image are blurred. The example includes shared text and a short URL and covers a video post only."
  },
  "download-bilibili-video-iphone": {
    "title": "How to download Bilibili videos on iPhone and iPad",
    "description": "Download a Bilibili video with ClipDock on iPhone or iPad: copy its link, choose available media, and save it to Photos.",
    "intro": "Copy the link to a Bilibili video you have permission to save. Paste it into ClipDock, download the media you want, then save or share it.",
    "tips": [
      {
        "title": "Check the video version",
        "text": "This example returns a background-music version. If the source has multiple versions or episodes, check the returned title, thumbnail, and downloaded contents before saving."
      }
    ],
    "faq": [
      {
        "question": "Can I use a b23.tv short URL directly?",
        "answer": "This example copies a b23.tv link from the video share panel and successfully downloads it. Make sure it points to the intended video."
      },
      {
        "question": "Does every video offer 1080p?",
        "answer": "No. Use the resolutions returned for your link."
      },
      {
        "question": "Does a single-video link download every part of a multi-part video?",
        "answer": "This workflow saves a single video. Check the title and content returned by extraction; the preview list’s item count is not the number of parts in that video."
      },
      {
        "question": "How do I download more uploads from a creator?",
        "answer": "Copy the creator’s profile link and load it in Batch. See the Bilibili profile batch download guide."
      }
    ],
    "steps": [
      {
        "title": "Copy the Bilibili video link",
        "text": "Open the video in Bilibili, open Share, and choose Copy link. To download several uploads from one creator, use the profile batch guide instead."
      },
      {
        "title": "Paste the link and extract",
        "text": "Open Extract → Video in ClipDock. Tap Paste under Extract from Link, or check the link if it was filled from the clipboard. Confirm that it points to your Bilibili video, then tap Extract."
      },
      {
        "title": "Choose a quality and start downloading",
        "text": "In Select Quality, check the title and thumbnail, then compare resolution, format, and estimated size. Select an option and tap Download. Available quality depends on the video.",
        "sections": [
          {
            "title": "Balance resolution and size",
            "text": "Higher resolution may retain more detail and use more space. Compare the estimates for your needs. These values belong to this example; other videos can return different options."
          },
          {
            "title": "Decide whether to save a quality preference",
            "text": "Set this quality as default and don’t ask again stores your choice. Leave it off if you want to compare options for each download."
          }
        ]
      },
      {
        "title": "Monitor the download",
        "text": "Tap View Task or open Manager to check download progress, speed, and time remaining. Wait for the task to finish before opening the file."
      },
      {
        "title": "Preview and save the video",
        "text": "Open the video in Manager’s Done list and check its picture and sound. If it has not been saved automatically, tap Save to Photos and allow access if prompted. Open Photos to check the saved copy.",
        "sections": [
          {
            "title": "Use the final file information",
            "text": "Estimated and final sizes can differ. Check the downloaded file’s size and playback rather than relying on the estimate."
          },
          {
            "title": "1 / 63 is a position in the preview list",
            "text": "A counter such as 1 / 63 means the first item in a 63-item preview list. It does not count parts of one video. Use the arrows to switch items and check the title and source."
          },
          {
            "title": "Done does not mean saved to Photos",
            "text": "Done means the file has downloaded into ClipDock. Enable Auto-Save Completed Downloads to Photos in Download Settings for automatic saving, or tap Save to Photos yourself. If it is missing from Photos, check permissions and any save errors."
          }
        ]
      }
    ],
    "exampleNote": "The screenshots illustrate the Bilibili workflow with English app controls. Source content may use another language. They show the save action, not a completed Photos save. Available media, formats, and quality depend on your link. The example uses a b23.tv link to a single video labeled as a background-music version, not an all-parts download."
  },
  "download-youtube-video-iphone": {
    "title": "How to download YouTube videos on iPhone and iPad",
    "description": "Save a YouTube video you own or have permission to download on iPhone or iPad. Compare MP4 sizes and check the sound in ClipDock before saving to Photos.",
    "intro": "To save one video you own or have permission to download, copy its link from the YouTube player. Paste it into Extract → Video, choose a file and check the sound before exporting to Photos.",
    "overview": {
      "title": "What Select Quality tells you",
      "sections": [
        {
          "title": "Compare the MP4 options",
          "text": "For the video in step 3, ClipDock estimates 85 MB at 1080p, 37.7 MB at 720p and 22 MB at 480p. The finished file in step 5 shows 76.95 MB. Use the estimates to compare choices and check the actual size in Done."
        },
        {
          "title": "Check sound in the finished file",
          "text": "The rows in this example show resolution and file type. Neither tells you whether you’ll hear sound. When the source supplies separate video and audio tracks as a pair, ClipDock downloads both and tries to combine them automatically."
        },
        {
          "title": "For several videos",
          "text": "If Batch appears in Extract, use the playlist’s own Share button to get a link for the list.",
          "link": {
            "label": "Choose videos from a YouTube playlist",
            "href": "/articles/download-youtube-playlist-iphone/"
          }
        },
        {
          "title": "For captions or audio alone",
          "text": "If you see Subtitles in Extract, use the video link to look for existing captions. For an M4A file, open Process → Extract Audio and select the downloaded video.",
          "link": {
            "label": "Extract YouTube subtitles as SRT or VTT",
            "href": "/articles/extract-youtube-subtitles-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "The video in Done is silent",
        "text": "Play a passage with speech or music in YouTube. Turn up the media volume and check the same passage in Done. If only the download is silent, try another available quality and compare before saving to Photos."
      }
    ],
    "faq": [
      {
        "question": "What if the download appears in Failed?",
        "answer": "Open the task to read the error. If the selected quality is unavailable, tap “Check Again and Choose Quality” when offered. For a temporary problem, “Retry Current Quality” keeps the same resolution."
      },
      {
        "question": "Why did the download start without asking about quality?",
        "answer": "Manual downloads can skip the picker. To get it back, open Download Settings and turn on Ask for Quality for Manual Downloads. Automatic downloads use Default Download Quality."
      }
    ],
    "steps": [
      {
        "title": "Copy the YouTube video’s share link",
        "text": "Open the individual video, tap Share and choose Copy link. ClipDock does not bypass DRM, memberships or restrictions on private videos."
      },
      {
        "title": "Paste the URL in Extract → Video",
        "text": "Find Extract from Link and tap Paste if the field is empty. Check that the address matches the video and tap Extract."
      },
      {
        "title": "Choose a version if prompted",
        "text": "Check the title and thumbnail in Select Quality. Tap the row you want and then Download. Leave the default switch off to compare sizes again next time."
      },
      {
        "title": "Wait for the file to reach Done",
        "text": "Tap View Task to follow the download in Manager. If ClipDock is still combining tracks, wait until the video appears in Done."
      },
      {
        "title": "Listen before saving to Photos",
        "text": "In Done, listen for a cue you remember from the original, such as the first line of speech. If the sound matches, tap Save to Photos unless ClipDock has already saved a copy."
      }
    ],
    "exampleNote": "The screenshots illustrate the YouTube workflow with English app controls. Source content may use another language. They show the save action, not a completed Photos save. Available media, formats, and quality depend on your link."
  },
  "download-instagram-reels-iphone": {
    "title": "How to download Instagram Reels on iPhone",
    "description": "Save an Instagram Reel you own or have permission to keep directly to iPhone Photos using ClipDock. Copy the Reel link, extract the video, and export cleanly.",
    "intro": "Instagram lets you bookmark Reels inside your account, and only lets creators turn on downloads for select public Reels—often with a watermark attached. When you want to archive your own Reels or save an authorized clip straight to Apple Photos, ClipDock extracts the video from its share link in a few taps.",
    "overview": {
      "title": "What to know before saving Instagram Reels on iOS",
      "sections": [
        {
          "title": "Instagram Save bookmark vs. an actual file in Photos",
          "text": "Tapping the ribbon icon in Instagram only adds the Reel to a private collection inside the app, where it disappears if the post is deleted or you go offline. ClipDock downloads the media file locally into Manager so you can export a playable MP4 to Photos or Files."
        },
        {
          "title": "Reels links vs. Stories and creator profiles",
          "text": "Public Reel links (/reel/...) and video post links work directly in Extract → Video. Instagram Stories expire quickly and often require an authenticated viewer, while private accounts remain blocked by Instagram’s permissions. To save multiple posts from one public creator, load their profile link in Batch instead.",
          "link": {
            "label": "Batch download posts from an Instagram profile",
            "href": "/articles/batch-download-instagram-profile-iphone/"
          }
        },
        {
          "title": "Saving several Reels while scrolling your feed",
          "text": "If you are collecting authorized Reels across multiple accounts, switching back and forth to paste each link slows you down. Turn on Copy-to-Download with Picture in Picture active to queue every Reel link the moment you copy it inside Instagram.",
          "link": {
            "label": "Queue copied links automatically without leaving Instagram",
            "href": "/articles/copy-link-auto-download-iphone/"
          }
        },
        {
          "title": "Turn a downloaded Reel into a Live Photo",
          "text": "Once the Reel is saved in ClipDock or Apple Photos, you can use ClipDock’s local Video to Live Photo tool to turn up to three seconds of the clip into a Live Photo with a custom cover frame.",
          "link": {
            "label": "Convert a video clip into an iPhone Live Photo",
            "href": "/articles/video-to-live-photo-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "Reel link fails or returns no media",
        "text": "Check that the account is public and the Reel has not been removed or age/region restricted. A copied URL never bypasses private-account locks or login walls, so retrying the same restricted link will not unlock it."
      }
    ],
    "faq": [
      {
        "question": "Does this same method download Instagram Stories?",
        "answer": "Not reliably. Reels have persistent public share links, whereas Stories expire after 24 hours and frequently require a signed-in session that public-link extraction cannot access."
      },
      {
        "question": "How can I download multiple Reels from the same Instagram creator at once?",
        "answer": "Open the creator’s profile page, copy the profile URL from the top-right three-dot menu, and load it under Extract → Batch instead of copying one Reel link at a time."
      }
    ],
    "steps": [
      {
        "title": "Copy the Reel’s share link in Instagram",
        "text": "Open the Reel you want to archive, tap the Share (paper plane) icon, and choose Copy link. Make sure you are copying the individual Reel URL rather than the account’s profile URL."
      },
      {
        "title": "Paste the Reel link into ClipDock",
        "text": "Open ClipDock, go to Extract → Video, tap Paste inside Extract from Link (or confirm the auto-filled clipboard address), and tap Extract."
      },
      {
        "title": "Watch the download finish in Manager",
        "text": "Tap View Task or open the Manager tab to follow download progress and transfer speed until the Reel clears the Active queue."
      },
      {
        "title": "Preview the Reel and save it to Photos",
        "text": "Select the completed clip under Manager’s Done tab to verify video and audio sync. Tap Save to Photos if Auto-Save is disabled, grant Photos permission on first use, and confirm the Reel appears in Apple Photos."
      }
    ],
    "exampleNote": "The screenshots illustrate the Instagram workflow with English app controls. Source content may use another language. They show the save action, not a completed Photos save. Available media, formats, and quality depend on your link."
  },
  "download-x-twitter-video-iphone": {
    "title": "How to download X (Twitter) videos on iPhone",
    "description": "Find the original video in an X (Twitter) thread, compare MP4 sizes in ClipDock and save a copy to iPhone Photos.",
    "intro": "If a post on X quotes another post, open the one that contains the video. Copy its link from Share, then check the thumbnail in ClipDock before choosing a resolution.",
    "overview": {
      "title": "How to check the post and the file",
      "sections": [
        {
          "title": "Start with the original post",
          "text": "If you have permission to save the clip, check the post’s own menu for a download option. To use ClipDock, open the post where the author attached the video and copy its link."
        },
        {
          "title": "Find Copy Link in the share menu",
          "text": "In the screenshot, Copy Link is at the lower left. The large Set up button in the middle belongs to X Chat."
        },
        {
          "title": "Compare three MP4 versions",
          "text": "For this clip, the estimated sizes are 1.2 MB at 720p, 533 KB at 480p and 264 KB at 360p. If you need to read small lettering, try the highest resolution and pause on a line of text."
        },
        {
          "title": "Keep the sound on its own",
          "text": "If the part you need is a spoken quote, you can trim the downloaded video to that passage before extracting the audio.",
          "link": {
            "label": "Extract M4A audio from a downloaded video",
            "href": "/articles/extract-audio-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "The thumbnail shows the wrong clip",
        "text": "Confirm you copied the link to the exact post containing the video—not a profile page or a separate reply—and check that the post is public. Protected accounts and age-gated media requiring sign-in cannot be fetched via a public link."
      }
    ],
    "faq": [
      {
        "question": "Can ClipDock download videos from protected or login-only X accounts?",
        "answer": "No. A copied URL does not bypass X privacy locks, protected-account followers-only rules, or sign-in gates."
      },
      {
        "question": "Can I save just the sound from an X video?",
        "answer": "Yes. Select the saved video in Process → Extract Audio. When the .m4a file is ready, tap Share File → Save to Files."
      }
    ],
    "steps": [
      {
        "title": "Copy the X post’s link",
        "text": "Tap Share below the video in X, then Copy Link."
      },
      {
        "title": "Paste the link into ClipDock",
        "text": "Open Extract in ClipDock. If there are tabs, choose Video. Paste the address of the post you opened in X and tap Extract."
      },
      {
        "title": "Choose a resolution in Select Quality",
        "text": "Match the thumbnail to the clip you saw on X. If the picture is wrong, go back to the quoted post before you choose a resolution and tap Download."
      },
      {
        "title": "Follow progress in Manager",
        "text": "Tap View Task. If the transfer fails, open the entry in Manager → Failed and read the error before retrying."
      },
      {
        "title": "Save the video to Photos",
        "text": "Find the post in Manager → Done. Play the opening seconds to check which of the two clips you saved. With Auto-Save off, tap Save to Photos."
      }
    ],
    "exampleNote": "The screenshots illustrate the X workflow with English app controls. Source content may use another language. They show the save action, not a completed Photos save. Available media, formats, and quality depend on your link. The central Set up button in the sharing image belongs to X Chat; Copy Link is at the lower left."
  }
};
