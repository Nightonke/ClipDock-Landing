import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "download-tiktok-video-iphone": {
    "title": "How to save Twitter (X), Instagram, TikTok and Facebook videos on iPhone",
    "description": "Copy a link from X, Instagram Reels, TikTok or Facebook, preview the file in ClipDock and save it to iPhone Photos.",
    "intro": "Copy the link to a post you own or have permission to save. Paste it into Extract → Video in ClipDock. Once the download finishes, open Manager → Done and tap Save to Photos.",
    "overview": {
      "title": "Where to find the link",
      "sections": [
        {
          "title": "Twitter (X)",
          "text": "If a post quotes another video, open the original post first. Tap Share → Copy link. Check the thumbnail in ClipDock before downloading.",
          "illustration": {
            "id": "x-copy-orange",
            "label": "See the share menu in X"
          }
        },
        {
          "title": "Instagram Reels",
          "text": "Open the Reel and tap the paper plane, then Copy link. A profile link opens a list of posts in Batch.",
          "illustration": {
            "id": "instagram-copy-orange",
            "label": "Find Copy link on a Reel"
          }
        },
        {
          "title": "Facebook",
          "text": "Open the video or Reel and tap Share → Copy link. If Photos won’t accept a WebM file, choose MP4 when offered or convert your local copy.",
          "illustration": {
            "id": "facebook-select-quality",
            "label": "Compare the Facebook file formats"
          }
        },
        {
          "title": "TikTok",
          "text": "Tap the share arrow on the right of the video. The screenshots below follow one TikTok clip from its share menu to Photos."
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
        "answer": "Done means the file is in ClipDock. Open it and tap Save to Photos. Check photo permissions if the save fails."
      },
      {
        "question": "How do I save several posts from one account?",
        "answer": "In Batch, paste a supported creator profile link. Load the list and select the posts you have permission to keep."
      }
    ],
    "steps": [
      {
        "title": "Copy the post link",
        "text": "Tap Copy link on the post. If the link opens a creator’s profile, go back and share the individual clip."
      },
      {
        "title": "Paste it in Extract → Video",
        "text": "Tap Paste, check the address, then tap Extract. If you see several versions, compare the thumbnail, format and size before choosing one."
      },
      {
        "title": "Check the queue",
        "text": "Open Manager → Active to follow the transfer. When the file moves to Done, tap its title."
      },
      {
        "title": "Save the file to Photos",
        "text": "Play a few seconds to check picture and sound. Tap Save to Photos and allow access if prompted. If automatic saving is on, check Photos first."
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
    "description": "Save a Xiaohongshu (RedNote) video post to iPhone Photos with ClipDock. Paste the full share text with its short link, preview multi-item results, and export cleanly.",
    "intro": "Paste the whole share message from Xiaohongshu (RedNote), including the caption. ClipDock looks for the xhslink.com address in the text. If the post contains several files, check which one is on screen before saving it.",
    "overview": {
      "title": "Which file will Photos get?",
      "sections": [
        {
          "title": "Read the counter",
          "text": "The preview in step 4 shows a car and the counter 1/2. That clip runs for 31 seconds and is listed as 4.06 MB. Use the arrows to see the second file."
        },
        {
          "title": "Check the destination",
          "text": "Done means the file is in ClipDock. Tap Save to Photos on the preview you want, then check the Photos app."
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
        "question": "Why does a single post have two results?",
        "answer": "One post can contain several media files. The counter refers to the files in the preview."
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
        "title": "Paste the message in Extract → Video",
        "text": "If the caption and short link already appear, check the address and tap Extract. Otherwise, tap Paste first.",
        "sections": [
          {
            "title": "Keep the short link intact",
            "text": "In the screenshot, the post title and link share the same field. If you edit the text, keep the path after xhslink.com/ intact."
          }
        ]
      },
      {
        "title": "Follow the task in Manager",
        "text": "Open View Task or go to Manager → Active. Wait for the file to appear in Done."
      },
      {
        "title": "Compare the previews",
        "text": "Open the completed item. Play the clip and check the sound. Tap Save to Photos and allow access if prompted.",
        "sections": [
          {
            "title": "Choose another file",
            "text": "Tap the right arrow to move from 1/2 to 2/2. Check each preview before saving."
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
    "description": "Save a YouTube video you own or have permission to keep onto iPhone or iPad with ClipDock. Compare available resolutions and formats, download locally, and export to Photos.",
    "intro": "To save one video you own or have permission to download, copy its link from the YouTube player. Paste it into Extract → Video, choose a file and check the sound before exporting to Photos.",
    "overview": {
      "title": "Video links, playlists and quality",
      "sections": [
        {
          "title": "YouTube offline cache vs. saving to Photos",
          "text": "Downloading inside the official YouTube app never puts an MP4 in your Camera Roll or lets you open the clip in editors. ClipDock saves eligible public videos into its local Manager first, letting you verify picture and audio before exporting to Apple Photos or Files. It does not bypass DRM, memberships, or private-video gates."
        },
        {
          "title": "Choosing resolution and checking audio streams",
          "text": "After extraction, Select Quality lists the video formats and estimated sizes returned for that specific link. Higher resolutions look sharper for editing or full-screen playback but take more storage; if you ever pick a stream that plays without sound, check the other available resource entries in Select Quality before re-downloading."
        },
        {
          "title": "Single videos vs. full playlists and captions",
          "text": "This guide handles one video at a time. If you want to queue multiple clips from a series or course list together, load the playlist link in Batch instead; if you need the spoken transcript or subtitles as SRT or VTT, use the dedicated YouTube captions extractor.",
          "link": {
            "label": "Batch download a YouTube playlist",
            "href": "/articles/download-youtube-playlist-iphone/"
          }
        },
        {
          "title": "Need the transcript or audio track separately?",
          "text": "Once a YouTube clip is downloaded, you can also extract an M4A soundtrack locally in ClipDock or pull available caption tracks directly from the video URL without downloading the video file at all.",
          "link": {
            "label": "Extract YouTube subtitles as SRT or VTT",
            "href": "/articles/extract-youtube-subtitles-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "The downloaded YouTube file plays without sound",
        "text": "Some high-resolution streams on YouTube are packaged without an embedded audio track. Re-extract the link and select a combined video-and-audio option in Select Quality, or pair the clip with an audio track you already own using Merge Audio and Video."
      }
    ],
    "faq": [
      {
        "question": "Can I download an entire YouTube playlist or channel with a single video link?",
        "answer": "No. Extract → Video processes one video URL at a time. To load multiple videos from a curated playlist, copy the playlist’s share link and paste it into Extract → Batch."
      },
      {
        "question": "Why don’t all YouTube videos offer 1080p or 4K in Select Quality?",
        "answer": "The resolution and format options shown in Select Quality reflect what the source upload and platform response make available for that specific link. Older uploads, Shorts, and restricted streams may offer fewer choices."
      }
    ],
    "steps": [
      {
        "title": "Copy the YouTube video’s share link",
        "text": "Open the video in the YouTube app or Safari, tap Share, and choose Copy link. If you intend to save an entire series, copy the playlist URL instead and switch to the playlist batch guide."
      },
      {
        "title": "Paste the URL in Extract → Video",
        "text": "Switch to ClipDock’s Extract → Video screen, tap Paste under Extract from Link (or verify the auto-filled clipboard URL), and tap Extract to fetch available video options."
      },
      {
        "title": "Pick your resolution and format",
        "text": "In Select Quality, confirm the thumbnail and compare each option’s resolution, container format, and estimated file size. Select the version that fits your storage and playback needs, tap Download, and only enable the default-quality toggle if you want future links to skip this picker."
      },
      {
        "title": "Track transfer progress in Manager",
        "text": "Tap View Task or open Manager’s Active tab to watch download speed, percentage, and remaining time until the task moves into Done."
      },
      {
        "title": "Verify playback and save to Apple Photos",
        "text": "Open the finished entry under Manager’s Done tab and play a few seconds to confirm both picture and audio match your expectations. Tap Save to Photos (unless Auto-Save Completed Downloads to Photos is already turned on) and grant Photos permission if asked."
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
    "description": "Save a video from an X (Twitter) post to iPhone Photos using ClipDock. Copy the exact post link, pick your resolution, and export the MP4 cleanly.",
    "intro": "If a post on X quotes another post, open the one that contains the video. Copy its link from Share, then check the thumbnail in ClipDock before choosing a resolution.",
    "overview": {
      "title": "Which post contains the clip?",
      "sections": [
        {
          "title": "Why X has no native Save Video option on iOS",
          "text": "X only lets you share a post link or bookmark it inside the app unless you subscribe to specific creator download toggles. Extracting through ClipDock gives you a local MP4 file for posts you own or have permission to save."
        },
        {
          "title": "Copy the video’s post URL—not a quote tweet or X Chat prompt",
          "text": "When you tap Share on X, the central Set up button belongs to X Chat, while Copy Link sits in the lower-left action row. Also make sure you copy the link of the post actually holding the video rather than a quote-post commentary that embeds someone else’s clip."
        },
        {
          "title": "Comparing returned resolutions in Select Quality",
          "text": "X commonly serves multiple MP4 variants for the same clip—for example, a lightweight version for fast messaging and a sharper HD stream for editing or full-screen playback. Review the resolution and estimated size in Select Quality before tapping Download."
        },
        {
          "title": "Need only the audio or saving multiple clips from X?",
          "text": "After saving an X clip, you can strip out its soundtrack as an M4A file in one step, or turn on background clipboard detection if you are gathering multiple clips while scrolling your timeline.",
          "link": {
            "label": "Extract M4A audio from a downloaded video",
            "href": "/articles/extract-audio-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "ClipDock extracts the wrong media or finds nothing",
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
        "answer": "Yes. Download the video into ClipDock first, then run Process → Extract Audio on the saved clip to export its audio track as an M4A file into Files."
      }
    ],
    "steps": [
      {
        "title": "Copy the X post’s link",
        "text": "Open the post holding the video in X, tap the Share icon below the media, and tap Copy Link at the lower left (ignore the central X Chat Set up button)."
      },
      {
        "title": "Submit the post URL in ClipDock",
        "text": "Open Extract → Video in ClipDock, tap Paste under Extract from Link (or check the auto-filled URL), verify it points to your X post, and tap Extract."
      },
      {
        "title": "Choose a resolution in Select Quality",
        "text": "Check the preview thumbnail alongside each resolution, file format, and estimated size. Pick the variant you prefer, tap Download, and leave the default-quality switch off if you want to compare sizes on future posts."
      },
      {
        "title": "Follow progress in Manager",
        "text": "Tap View Task or switch to Manager to track download speed and completion status while the file transfers."
      },
      {
        "title": "Inspect playback and export to Photos",
        "text": "Open the completed video in Manager’s Done list to make sure picture and sound play cleanly, then tap Save to Photos (if Auto-Save is off) and approve Photos access on first run."
      }
    ],
    "exampleNote": "The screenshots illustrate the X workflow with English app controls. Source content may use another language. They show the save action, not a completed Photos save. Available media, formats, and quality depend on your link. The central Set up button in the sharing image belongs to X Chat; Copy Link is at the lower left."
  }
};
