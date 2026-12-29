import type { TutorialCopy } from "../../types";
export const copy: Record<string, TutorialCopy> = {
  "batch-download-bilibili-collection-iphone": {
    "title": "How to batch download Bilibili collection videos on iPhone and iPad",
    "description": "Copy a Bilibili collection share link into ClipDock, load videos, choose quality and add a batch to the queue. Includes a b23.tv link example.",
    "intro": "A Bilibili collection download starts with the collection’s share link. It can help back up your own series or authorized videos without copying each episode’s link separately.",
    "tips": [
      {
        "title": "The extracted count differs from the collection’s episode count",
        "text": "Check that you copied the collection link, then check loaded pages, account limits and resource availability. Select loaded only selects currently loaded resources, and the returned list may not include every episode. Avoid repeatedly submitting the whole collection without checking."
      }
    ],
    "faq": [
      {
        "question": "How does a Bilibili collection link differ from a creator profile link?",
        "answer": "A collection link identifies a group of videos, while a profile link identifies a creator page. Copy the link from the target collection’s share panel. A b23.tv short link alone does not establish the source type, so check the collection name and returned list after loading."
      },
      {
        "question": "Will completed batch downloads automatically appear in Photos?",
        "answer": "Enable Auto-Save Completed Downloads to Photos in Download Settings to save supported downloads automatically. Otherwise, use Save to Photos after downloading. Saving requires photo access and a supported format."
      }
    ],
    "steps": [
      {
        "title": "Copy the Bilibili collection link",
        "text": "Open the collection you want to download in Bilibili. Tap the Share button in the collection panel, then choose Copy link. The example collection is a dance series showing 62 episodes. Confirm that you are sharing the collection, rather than the individual video currently playing."
      },
      {
        "title": "Paste the collection link in Batch",
        "text": "Open Extract in ClipDock, switch to Batch, and tap Paste to enter the copied link. This example uses the b23.tv short link below. Use the actual address copied from your target collection’s share panel.",
        "exampleUrl": "https://b23.tv/drSfmMh"
      },
      {
        "title": "Load the collection list and wait for results",
        "text": "Tap Load list and wait for Loading list to finish. This only retrieves selectable resources; it does not start downloading. You still need to select items and tap Add to queue."
      },
      {
        "title": "Select videos and add them to the queue",
        "text": "Confirm that the source name matches your collection and select the videos you want. Use Select loaded as needed. Choose Batch quality, confirm the selected count, then tap Add to queue. The example shows 62 loaded and selected items, with Add to queue (62) on the button."
      },
      {
        "title": "Check queue status and download progress",
        "text": "Open Manager to follow your downloads. Active contains queued and running tasks, Done contains completed files, and Failed contains tasks that need attention. Open a task to check its status."
      }
    ],
    "exampleNote": "The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples.",
    "overview": {
      "title": "Match the collection before selecting episodes",
      "sections": [
        {
          "title": "A collection is a selected series, not an entire creator page",
          "text": "Open the collection panel for the series you want and share from there. For the creator’s wider set of uploads, use the profile workflow. Both may use a short share address, so the short domain alone cannot tell you which source you copied.",
          "link": {
            "label": "Download from a Bilibili creator profile",
            "href": "/articles/batch-download-bilibili-profile-iphone/"
          }
        },
        {
          "title": "What the 62-item example establishes",
          "text": "The supplied collection screenshot shows 62 episodes. ClipDock’s selection screen shows one loaded page, 62 posts, 62 items and 62 selected. This demonstrates the list that was returned for that example. The later queue image does not establish that all 62 downloads or Photos saves completed."
        },
        {
          "title": "Use a single-video link to check one episode",
          "text": "If you only need an episode, or want to check its available media separately, use its own share link. For a collection, compare the returned series name, thumbnails and episode count before adding the queue.",
          "link": {
            "label": "Save one Bilibili video",
            "href": "/articles/download-bilibili-video-iphone/"
          }
        },
        {
          "title": "Confirm the loaded range and the saved result",
          "text": "The free version loads the first two pages; more pages require VIP. A collection may return fewer resources than its displayed episode count. After downloading, preview a completed episode and confirm it appears in Photos if that is your intended destination."
        }
      ]
    }
  },
  "batch-download-tiktok-hashtag-iphone": {
    "title": "How to batch download TikTok hashtag videos on iPhone and iPad",
    "description": "Use a TikTok hashtag URL in ClipDock, load videos, choose quality and add a batch to the queue. Includes a beauty hashtag link format example.",
    "intro": "A TikTok hashtag download starts with a topic page. It can help save your own or authorized videos under the same tag without copying each video link separately. This guide uses the beauty hashtag as an example.",
    "tips": [
      {
        "title": "The results differ from the hashtag page",
        "text": "Confirm that the link contains /tag/, then check the topic name, loaded pages and account limits. The returned list may not include every video under the hashtag. Select loaded only selects loaded resources. Avoid repeatedly submitting the whole list without checking."
      }
    ],
    "faq": [
      {
        "question": "How does a TikTok hashtag link differ from a profile link?",
        "answer": "A hashtag link identifies content under a topic and can include videos from different creators. A profile link identifies one creator. For hashtag batch downloads, use a full URL such as https://www.tiktok.com/tag/beauty, rather than just #beauty."
      },
      {
        "question": "Will completed batch downloads automatically appear in Photos?",
        "answer": "Enable Auto-Save Completed Downloads to Photos in Download Settings to save supported downloads automatically. Otherwise, use Save to Photos after downloading. Saving requires photo access and a supported format."
      }
    ],
    "steps": [
      {
        "title": "Paste the TikTok hashtag link in Batch",
        "text": "TikTok hashtag links use the format https://www.tiktok.com/tag/topic-name. The example below uses beauty. Open Extract in ClipDock, switch to Batch, and tap Paste to enter the full link. Do not add # before the topic name in the URL.",
        "exampleUrl": "https://www.tiktok.com/tag/beauty"
      },
      {
        "title": "Load the hashtag list and wait for results",
        "text": "Tap Load list and wait for Loading list to finish. This only retrieves selectable resources; it does not start downloading. You still need to select items and tap Add to queue."
      },
      {
        "title": "Select videos and add them to the queue",
        "text": "Confirm beauty as the source and select the videos you want. Use Select loaded as needed. Choose Batch quality, confirm the selected count, then tap Add to queue. The example shows 19 loaded and selected items, with Add to queue (19) on the button."
      },
      {
        "title": "Check queue status and download progress",
        "text": "Open Manager to follow your downloads. Active contains queued and running tasks, Done contains completed files, and Failed contains tasks that need attention. Open a task to check its status."
      }
    ],
    "exampleNote": "The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples."
  },
  "batch-download-instagram-hashtag-iphone": {
    "title": "How to batch download Instagram hashtag photos on iPhone and iPad",
    "description": "Use an Instagram hashtag URL in ClipDock, load images, filter resources and add a batch to the queue. Includes a model hashtag link format example.",
    "intro": "An Instagram hashtag download starts with a topic page. It can help save your own or authorized photos under the same tag without copying each post link separately. This guide uses the model hashtag as an example.",
    "tips": [
      {
        "title": "The results differ from the hashtag page",
        "text": "Confirm that the link contains /explore/tags/, then check the topic name, loaded pages and account limits. The returned list may not include every post under the hashtag. Select loaded only selects loaded resources. Avoid repeatedly submitting the whole list without checking."
      }
    ],
    "faq": [
      {
        "question": "How does an Instagram hashtag link differ from a profile link?",
        "answer": "A hashtag link identifies content under a topic and can include posts from different creators. A profile link identifies one creator. For hashtag batch downloads, use a full URL such as https://www.instagram.com/explore/tags/model, rather than just #model."
      },
      {
        "question": "Will completed batch downloads automatically appear in Photos?",
        "answer": "Enable Auto-Save Completed Downloads to Photos in Download Settings to save supported downloads automatically. Otherwise, use Save to Photos after downloading. Saving requires photo access and a supported format."
      }
    ],
    "steps": [
      {
        "title": "Paste the Instagram hashtag link in Batch",
        "text": "Instagram hashtag links use the format https://www.instagram.com/explore/tags/topic-name. The example below uses model. Open Extract in ClipDock, switch to Batch, and tap Paste to enter the full link. Do not add # before the topic name in the URL.",
        "exampleUrl": "https://www.instagram.com/explore/tags/model"
      },
      {
        "title": "Load the hashtag list and wait for results",
        "text": "Tap Load list and wait for Loading list to finish. This only retrieves selectable resources; it does not start downloading. You still need to select items and tap Add to queue."
      },
      {
        "title": "Select photos and add them to the queue",
        "text": "Confirm model as the source and select the photos you want. Use the Image filter or Select loaded as needed. After filtering, check the selected items and count before tapping Add to queue. The example shows 21 loaded and selected items labeled Image, with Add to queue (21) on the button."
      },
      {
        "title": "Check queue status and download progress",
        "text": "Open Manager to follow your downloads. Active contains queued and running tasks, Done contains completed files, and Failed contains tasks that need attention. Open a task to check its status."
      }
    ],
    "exampleNote": "The screenshots show selection of items labeled Image and a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples."
  },
  "batch-download-youtube-shorts-iphone": {
    "title": "How to batch download YouTube Shorts on iPhone and iPad",
    "description": "Use a YouTube channel’s Shorts page in ClipDock, load short videos, choose quality and add a batch to the queue. Includes a full URL example.",
    "intro": "A Shorts batch download starts with a channel’s Shorts page. It can help save your own or authorized short videos from one creator without copying each video link separately.",
    "tips": [
      {
        "title": "The results differ from the channel’s Shorts page",
        "text": "Confirm the channel handle and /shorts at the end of the URL, then check loaded pages and account limits. The returned list may not include every Short on the channel. Select loaded only selects loaded resources. Avoid repeatedly submitting the whole list without checking."
      }
    ],
    "faq": [
      {
        "question": "How does a channel Shorts link differ from a single Short’s link?",
        "answer": "An address such as https://youtube.com/@dailymoodvideo/shorts identifies a channel’s Shorts list. An address containing /shorts/video-ID identifies one short video. For batch downloading, use the list URL with the channel handle and /shorts at the end."
      },
      {
        "question": "Will completed batch downloads automatically appear in Photos?",
        "answer": "Enable Auto-Save Completed Downloads to Photos in Download Settings to save supported downloads automatically. Otherwise, use Save to Photos after downloading. Saving requires photo access and a supported format."
      }
    ],
    "steps": [
      {
        "title": "Paste the channel’s Shorts link in Batch",
        "text": "Use the full channel Shorts URL in the format https://youtube.com/@channel-handle/shorts. The example below uses @dailymoodvideo. Open Extract in ClipDock, switch to Batch, and tap Paste. Make sure the address keeps /shorts at the end.",
        "exampleUrl": "https://youtube.com/@dailymoodvideo/shorts"
      },
      {
        "title": "Load the Shorts list and wait for results",
        "text": "Tap Load list and wait for Loading list to finish. This only retrieves selectable resources; it does not start downloading. You still need to select items and tap Add to queue."
      },
      {
        "title": "Select videos and add them to the queue",
        "text": "Confirm @dailymoodvideo as the source and select the short videos you want. Use Select loaded as needed. Choose Batch quality, confirm the selected count, then tap Add to queue. The example shows 48 loaded and selected items, with Add to queue (48) on the button."
      },
      {
        "title": "Check queue status and download progress",
        "text": "Open Manager to follow your downloads. Active contains queued and running tasks, Done contains completed files, and Failed contains tasks that need attention. Open a task to check its status."
      }
    ],
    "exampleNote": "The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples."
  },
  "batch-download-youtube-hashtag-iphone": {
    "title": "How to batch download YouTube hashtag videos on iPhone and iPad",
    "description": "Use a YouTube hashtag URL in ClipDock, load videos, select quality and add a batch to the queue. Includes a carmusic link format example.",
    "intro": "A hashtag download starts with a YouTube topic page. It can help save your own or authorized videos from the same topic without copying each video link separately.",
    "tips": [
      {
        "title": "The results differ from the hashtag page",
        "text": "Confirm that the link contains /hashtag/, then check the topic name, loaded pages and account limits. The returned list may not include every video under the hashtag. Select loaded only selects loaded resources. Avoid repeatedly submitting the whole list without checking."
      }
    ],
    "faq": [
      {
        "question": "How does a hashtag link differ from a channel or playlist link?",
        "answer": "A hashtag link identifies a topic page that can contain videos from different creators. A channel link identifies a creator page, and a playlist link identifies a particular collection. Use a full topic URL such as https://youtube.com/hashtag/carmusic, rather than just #carmusic."
      },
      {
        "question": "Will completed batch downloads automatically appear in Photos?",
        "answer": "Enable Auto-Save Completed Downloads to Photos in Download Settings to save supported downloads automatically. Otherwise, use Save to Photos after downloading. Saving requires photo access and a supported format."
      }
    ],
    "steps": [
      {
        "title": "Paste the hashtag link in Batch",
        "text": "YouTube hashtag links use the format https://youtube.com/hashtag/topic-name. The example below uses carmusic. Open Extract in ClipDock, switch to Batch, and tap Paste to enter the full link. Do not add # before the topic name in the URL.",
        "exampleUrl": "https://youtube.com/hashtag/carmusic"
      },
      {
        "title": "Load the hashtag list and wait for results",
        "text": "Tap Load list and wait for Loading list to finish. This only retrieves selectable resources; it does not start downloading. You still need to select items and tap Add to queue."
      },
      {
        "title": "Select videos and add them to the queue",
        "text": "Confirm carmusic as the source and select the videos you want. Use Select loaded as needed. Choose Batch quality, confirm the selected count, then tap Add to queue. The example shows 36 loaded and selected items, with Add to queue (36) on the button."
      },
      {
        "title": "Check queue status and download progress",
        "text": "Open Manager to follow your downloads. Active contains queued and running tasks, Done contains completed files, and Failed contains tasks that need attention. Open a task to check its status."
      }
    ],
    "exampleNote": "The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples."
  },
  "batch-download-youtube-channel-iphone": {
    "title": "How to batch download YouTube channel videos on iPhone and iPad",
    "description": "Load a YouTube channel in ClipDock, select videos and quality, add tasks to the queue, and check missing items or download failures.",
    "intro": "A channel download starts with the creator’s channel page, rather than one video inside it. It can help back up your own uploads or authorized videos without copying each video link separately.",
    "tips": [
      {
        "title": "The extracted count differs from the channel count",
        "text": "Check loaded pages and account limits, then check for inaccessible videos. A channel’s displayed count is not necessarily the number currently downloadable. Select loaded only selects loaded resources. Avoid repeatedly submitting the whole channel without checking."
      }
    ],
    "faq": [
      {
        "question": "How does a channel download differ from a playlist download?",
        "answer": "Both are batch workflows, but the source page and range of included posts differ. A channel link identifies a creator page; a playlist link identifies a particular collection. Inspect the actual results for the URL you use."
      },
      {
        "question": "Will completed batch downloads automatically appear in Photos?",
        "answer": "Enable Auto-Save Completed Downloads to Photos in Download Settings to save supported downloads automatically. Otherwise, use Save to Photos after downloading. Saving requires photo access and a supported format."
      }
    ],
    "steps": [
      {
        "title": "Copy the YouTube channel link",
        "text": "Open the YouTube channel you want to download and use its Share action. In the share sheet, tap Copy link. The example channel is @fashion-house-mafia. Confirm that you copied the channel address, rather than a video or playlist URL."
      },
      {
        "title": "Paste the channel link in Batch",
        "text": "Open Extract in ClipDock, switch to Batch, and tap Paste to enter the channel link. The free version can load the first 2 pages; paid VIP is required to load more. Check the limit shown in your app."
      },
      {
        "title": "Load the channel list and wait for results",
        "text": "Tap Load list and wait for Loading list to finish. This only retrieves selectable resources; it does not start downloading. You still need to select items and tap Add to queue."
      },
      {
        "title": "Select videos and add them to the queue",
        "text": "Check the source and select the videos or images you want. Use the type filters and Select loaded as needed. Choose Batch quality, confirm the selected count, then tap Add to queue."
      },
      {
        "title": "Check queue status and download progress",
        "text": "Open Manager to follow your downloads. Active contains queued and running tasks, Done contains completed files, and Failed contains tasks that need attention. Open a task to check its status."
      }
    ],
    "exampleNote": "The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples."
  },
  "download-youtube-playlist-iphone": {
    "title": "How to download videos from a YouTube playlist on iPhone and iPad",
    "description": "Choose videos from a YouTube playlist in ClipDock, set a quality for the batch and find each finished download in Manager on iPhone or iPad.",
    "intro": "Use Share on the playlist itself. If you see Batch under Extract in ClipDock, paste the playlist link there and choose the videos you have permission to save. You can review the list before you download anything.",
    "overview": {
      "title": "Which videos are in the queue?",
      "sections": [
        {
          "title": "One page, 24 items",
          "text": "In step 3, one page contains 24 posts and 24 items. All 24 are checked, so the button reads Add to queue (24). If you uncheck one, look for 23 on the button before you tap it."
        },
        {
          "title": "What Manager counts",
          "text": "In step 4, Manager shows 24 active tasks, 7 done and 2 failed. These tabs include other jobs. To check this playlist, match each title to a file in Done."
        }
      ]
    },
    "tips": [
      {
        "title": "Only one video appears",
        "text": "You may have shared the episode from the player. Go back to the playlist title and use the playlist’s own Share button."
      }
    ],
    "faq": [
      {
        "question": "How do I pick just two videos?",
        "answer": "If all the videos are checked, tap Select loaded to clear the selection. Tap the two rows you want, then look for Add to queue (2)."
      },
      {
        "question": "Where do finished videos go?",
        "answer": "Open Done in Manager. To put a copy in your photo library, open the video and tap Save to Photos unless it has already been saved automatically."
      }
    ],
    "steps": [
      {
        "title": "Copy the playlist link",
        "text": "Tap Share on the playlist page and copy the link. The address shown here includes playlist?list=. In ClipDock, open Extract → Batch and tap Paste."
      },
      {
        "title": "Tap Load list",
        "text": "The heading here is a playlist ID. Match the first few titles to the order on YouTube. The free version loads the first two pages. You need paid VIP to load more."
      },
      {
        "title": "Choose videos and quality",
        "text": "Use the blue checkmarks to include or skip individual videos. Tap Batch quality to change the preference for this list, or keep Follow download settings. Tap Add to queue when the selection looks right."
      },
      {
        "title": "Find a particular video in Manager",
        "text": "In Active, Queued means a video is waiting. A percentage shows a transfer in progress. Find the title in Done to play it, or open the task in Failed to read the error."
      }
    ],
    "exampleNote": "The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples."
  },
  "batch-download-instagram-profile-iphone": {
    "title": "How to batch download Instagram profile videos and images on iPhone and iPad",
    "description": "Load a public Instagram profile in ClipDock Batch on iPhone or iPad. Filter videos or images, understand posts vs. media items and the free 2-page cap, and queue downloads cleanly.",
    "intro": "Archiving your own Instagram grid or saving several authorized Reels and carousel posts from one creator is slow when you copy links one post at a time. Paste a public profile URL into ClipDock’s Batch tab to preview loaded posts, filter down to videos or images, and queue only the media items you actually want.",
    "overview": {
      "title": "Before you load a profile: post counts, page limits, and scope",
      "sections": [
        {
          "title": "Profile URL vs. single Reel links and 24-hour Stories",
          "text": "Batch starts from a creator’s profile link (via the top-right three-dot menu) and pulls public grid posts and Reels. It does not access private profiles or temporary 24-hour Stories. If you only need one Reel, skip Batch and use the single-video guide instead.",
          "link": {
            "label": "Download a single Instagram Reel instead",
            "href": "/articles/download-instagram-reels-iphone/"
          }
        },
        {
          "title": "Why 12 posts can return 16 selectable media items",
          "text": "Instagram carousel posts bundle several photos or clips inside one grid post. ClipDock counts posts separately from individual media items—so 12 loaded posts can expand into 16 items. Use the All, Video, and Image filters before tapping Add to queue so you do not download unwanted slides."
        },
        {
          "title": "Free 2-page loading limit and what Load list actually does",
          "text": "Tapping Load list only fetches selectable previews onto your screen; nothing enters your download queue until you tap Add to queue. The free version loads up to the first 2 pages of a profile (additional pages require VIP), and Select loaded only checks items already fetched in this view."
        },
        {
          "title": "Collecting Reels from several creators or stitching them afterward",
          "text": "If you are browsing your feed and copying links from multiple different creators rather than one profile, turn on clipboard auto-download. Once profile Reels finish downloading into Manager, you can also combine clips sequentially with Stitch Videos.",
          "link": {
            "label": "Auto-download copied links across multiple creators",
            "href": "/articles/copy-link-auto-download-iphone/"
          }
        }
      ]
    },
    "tips": [
      {
        "title": "The loaded profile list is missing posts or Stories",
        "text": "Confirm you copied a public creator’s profile URL, then check the loaded page count against the free two-page limit and your account’s download allowance. Private posts, deleted items, and Stories do not appear in public batch results—avoid resubmitting the same profile repeatedly so you do not create duplicate queue tasks."
      }
    ],
    "faq": [
      {
        "question": "How can I batch download only videos or Reels from an Instagram profile?",
        "answer": "After Load list finishes, tap the Video filter tab at the top of the list instead of All, adjust your checkmarks, and confirm the count on Add to queue before submitting."
      },
      {
        "question": "Does tapping Load list start downloading the profile immediately?",
        "answer": "No. Load list only retrieves the selectable posts and media items for preview. Downloads start only after you confirm your selections, check Batch quality, and tap Add to queue."
      },
      {
        "question": "Why does ClipDock show 12 posts but 16 items on the selection screen?",
        "answer": "Posts and media items are counted in different units. Because a single carousel post can contain multiple photos or clips, total items often exceed the post count. Always verify the selected count on Add to queue."
      },
      {
        "question": "How many pages load for free, and does Unlimited apply to every user?",
        "answer": "The free tier loads the first 2 pages of a profile; loading more pages requires paid VIP. An Unlimited label in an example screenshot reflects that specific account’s state—always check the remaining allowance shown for your own account."
      }
    ],
    "steps": [
      {
        "title": "Copy the creator’s public Instagram profile URL",
        "text": "Open the creator’s profile page in Instagram, tap the three-dot menu in the upper-right corner, and tap Copy profile URL. Make sure you are copying the profile address rather than a single post’s link."
      },
      {
        "title": "Paste the profile link into Extract → Batch",
        "text": "Open ClipDock, switch to Extract → Batch, tap Paste, and verify the URL points to the Instagram profile you intend to load."
      },
      {
        "title": "Load the profile list (first 2 pages free)",
        "text": "Tap Load list and wait while Loading list fetches selectable media from the profile. Free accounts can load up to the first 2 pages; loading previews alone never starts any downloads."
      },
      {
        "title": "Filter by media type, pick Batch quality, and queue items",
        "text": "Confirm the creator name at the top, narrow down with the media type tabs or Select loaded, verify Batch quality and your selected count, then tap Add to queue.",
        "sections": [
          {
            "title": "Switch between All, Video, and Image filters",
            "text": "All lists every returned file, Video isolates video clips and Reels, and Image isolates still photos. Blue checkmarks mark selected items—always verify the total selection and Add to queue count after switching filters."
          },
          {
            "title": "Check post counts vs. individual media items",
            "text": "Carousel posts hold multiple photos or videos in one post, which is why the example displays 12 posts alongside 16 media items. Inspect thumbnails before queuing if you only want specific slides."
          },
          {
            "title": "Select loaded scope and replacing the profile link",
            "text": "Tap blue checkmarks on the right to toggle individual items, or tap Select loaded to check everything currently loaded on screen (it does not grab unloaded historical pages). Tap Change link if you loaded the wrong profile."
          },
          {
            "title": "Choose Batch quality and check your account allowance",
            "text": "Leave Batch quality on Follow download settings to reuse your default preference, or tap it to pick another available option for this queue. Confirm your remaining download allowance and the number inside Add to queue before submitting."
          }
        ]
      },
      {
        "title": "Track Active, Done, and Failed tasks in Manager",
        "text": "Open Manager to follow the batch: Active lists queued and transferring items, Done holds finished downloads ready for preview, and Failed flags items that hit an error.",
        "sections": [
          {
            "title": "Queued tasks vs. completed files saved to Photos",
            "text": "Items marked Queued have not finished downloading yet. Open completed items under Done to verify playback, tap Save to Photos if Auto-Save is off, and open any Failed entry individually to inspect its error instead of re-queuing the entire profile."
          }
        ]
      }
    ],
    "exampleNote": "The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples."
  },
  "batch-download-tiktok-profile-iphone": {
    "title": "How to download several Instagram or TikTok videos on iPhone",
    "description": "Copy a creator’s profile link, filter posts by media type and queue several Instagram or TikTok videos in ClipDock.",
    "intro": "Copy the creator’s profile link. If Batch appears under Extract in ClipDock, load the profile there and choose the videos you have permission to save. Watch for photos that are still checked when you switch filters.",
    "tips": [
      {
        "title": "A post is missing from the list",
        "text": "Switch back to All and check the account name and how many pages have loaded. If you see the wrong creator, use Change link. A post you can see on the profile may still be unavailable for download."
      }
    ],
    "faq": [
      {
        "question": "Does loading a profile start downloading?",
        "answer": "No. Load list shows what’s available. You start the downloads with Add to queue."
      },
      {
        "question": "Why does Add to queue show more files than I can see?",
        "answer": "The count includes selections hidden by the current filter. Switch to All to find them. To leave out photos, open Image and clear any blue checkmarks."
      },
      {
        "question": "Why are some items simply called Resource?",
        "answer": "Some items have a generic title. Use the thumbnail, media type, and date to identify them, then preview the downloaded file."
      }
    ],
    "steps": [
      {
        "title": "Copy the profile link",
        "text": "Start on the creator’s profile. Sharing a single Reel or TikTok video gives you the link to that post. The next screenshots show a TikTok profile."
      },
      {
        "title": "Paste the link in Batch",
        "text": "Open Extract → Batch in ClipDock. Tap Paste and check that the address points to the profile."
      },
      {
        "title": "Load the posts",
        "text": "Tap Load list. When the thumbnails appear, check that the posts belong to the right account."
      },
      {
        "title": "Choose files and quality",
        "text": "Under Video, leave a blue checkmark beside each clip you want. Switch back to All to review the full selection, choose Batch quality and tap Add to queue.",
        "sections": [
          {
            "title": "Recognize a carousel",
            "text": "In the Instagram example, the rows marked Image · 1/5, 2/5 and 3/5 are separate photos from one post. Each has its own checkmark."
          },
          {
            "title": "Select several videos at once",
            "text": "Under Video, Select loaded checks the available videos on the pages you’ve loaded, up to your account’s limit. If they’re all checked, the same button clears them."
          },
          {
            "title": "Batch quality",
            "text": "Leave Follow download settings selected to use your usual quality. To set a preference for this group, tap Batch quality and choose a resolution."
          },
          {
            "title": "If you can’t check another row",
            "text": "Compare the selected count with your remaining downloads. If you’ve reached the limit, clear a selection before choosing another video."
          }
        ]
      },
      {
        "title": "Check the queue in Manager",
        "text": "Use the thumbnail and title to find a post from the profile. Manager may also contain downloads from earlier sessions.",
        "sections": [
          {
            "title": "Follow a video from Active to Done",
            "text": "Queued means the video is waiting. Once it appears in Done, play it. If you need a copy in your library and it hasn’t saved automatically, tap Save to Photos."
          },
          {
            "title": "Check failed tasks individually",
            "text": "Open the entry in Failed and read its error. If a temporary connection problem interrupted one download, retry that item without resubmitting the profile."
          }
        ]
      }
    ],
    "exampleNote": "The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples.",
    "overview": {
      "title": "Which link should you copy?",
      "sections": [
        {
          "title": "Instagram",
          "text": "Open the creator’s profile and tap the three dots. In the menu shown here, tap Copy profile URL.",
          "illustration": {
            "id": "instagram-batch-profile-orange",
            "label": "Find Copy profile URL on Instagram"
          }
        },
        {
          "title": "TikTok",
          "text": "Tap the share arrow on the profile, then Copy link. The example below shows 33 posts with 42 media items."
        },
        {
          "title": "Why the numbers differ",
          "text": "The Instagram list shows 12 posts and 16 items. A carousel counts as one post even when several photos or videos from it appear in the list.",
          "illustration": {
            "id": "instagram-batch-select-orange",
            "label": "Compare the Instagram post and file counts"
          }
        },
        {
          "title": "Loading more posts",
          "text": "You can load up to two pages for free. Further pages require paid VIP. Your remaining downloads limit how many files you can select, even on a single page."
        }
      ]
    }
  },
  "batch-download-douyin-profile-iphone": {
    "title": "How to batch download Douyin profile videos on iPhone and iPad",
    "description": "Use a Douyin creator profile in ClipDock Batch on iPhone or iPad. Choose the right share link, check returned media, and handle missing posts without duplicating the queue.",
    "intro": "For several works by the same Douyin creator, start from that creator’s profile share link. A video share link identifies one work; a profile link identifies the creator. Keep those inputs separate and check the returned source before adding downloads.",
    "tips": [
      {
        "title": "The source name or returned works look wrong",
        "text": "Stop before adding the queue. Reopen the intended creator in Douyin, copy the profile’s share link, and use Change link. If the expected work still does not appear, try its individual video link when available instead of assuming the profile list is a complete archive."
      }
    ],
    "faq": [
      {
        "question": "Can I use a TikTok profile link for the same creator?",
        "answer": "Use the link copied from Douyin. The two platforms have separate addresses and returned resources; a similar creator name does not make a TikTok link a Douyin input."
      },
      {
        "question": "Why did the loaded list omit a work?",
        "answer": "Check the source, loaded page count, account limit and whether the work is accessible. The returned list can be incomplete. A missing item does not establish that the download queue failed, because the item may never have been added."
      },
      {
        "question": "Do the illustrations show a completed Douyin batch?",
        "answer": "No. They show the shared controls using a TikTok example. Check the source name, media list and completed files from your own Douyin link; the pictured account, counts and queue are not Douyin output."
      }
    ],
    "steps": [
      {
        "title": "Copy a link from the Douyin creator’s profile",
        "text": "Open the intended creator’s profile in Douyin and use its sharing menu to copy the link. If you arrived from a video, open the author’s profile before sharing. Keep the original copied address instead of constructing a URL from a display name."
      },
      {
        "title": "Use the profile as the Batch input",
        "text": "In ClipDock, open Extract → Batch, tap Paste, and inspect the pasted address. If the source is an individual work, return to Douyin and copy from the profile, or use the single-video guide for that work."
      },
      {
        "title": "Load and confirm the source",
        "text": "Tap Load list. When loading finishes, read the source name and inspect the returned thumbnails. If they do not match the intended creator, use Change link before selecting anything. Loading alone does not submit a download."
      },
      {
        "title": "Select the Douyin media you can identify",
        "text": "Start with a few recognizable works from the returned list. Choose the required media type and inspect the selected total before using Add to queue. Use the numbers in your own result, not the TikTok example shown beside these shared controls.",
        "sections": [
          {
            "title": "A work may contain more than one file",
            "text": "Posts counts works, while items counts media files. A photo-based work can contribute multiple items. Check whether you want its images, a video, or both rather than treating every selected item as one video."
          },
          {
            "title": "Select loaded has a limited scope",
            "text": "The command selects resources already returned in this session. It does not promise to select every work on the Douyin profile. Compare loaded pages with the account limit before deciding whether to continue."
          },
          {
            "title": "Quality comes from the returned resource",
            "text": "Check Batch quality and your download settings before submission. Choose from the options actually offered for your links; the settings shown in another platform’s screenshot do not guarantee a Douyin resolution or format."
          },
          {
            "title": "Confirm this selection before adding it",
            "text": "Read the count on Add to queue and check your available downloads. A smaller first batch makes it easier to identify incorrect sources or unsupported files before adding more works."
          }
        ]
      },
      {
        "title": "Verify files before submitting the profile again",
        "text": "In Manager, locate the tasks from this selection. Waiting or active tasks are still in progress. Open completed files to check that they belong to the intended Douyin creator.",
        "sections": [
          {
            "title": "Download completion is not Photos confirmation",
            "text": "Preview a completed file’s picture and sound. If it was not automatically saved, use Save to Photos and check the copy there. A queue count or thumbnail alone does not confirm a usable saved file."
          },
          {
            "title": "Investigate a failed work on its own",
            "text": "Read that task’s error and check whether the source work still opens in Douyin. Review the link and connection before retrying. Avoid re-adding the whole creator profile just to retry one failed work."
          }
        ]
      }
    ],
    "exampleNote": "This guide reuses TikTok images; the account, URL, and counts do not represent a recorded Douyin test. The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples.",
    "overview": {
      "title": "Choose the Douyin source you intend to save",
      "sections": [
        {
          "title": "One work or a creator’s profile?",
          "text": "If you only need one work, copy that work’s share link and use Extract → Video. Use Extract → Batch for a creator’s profile. Do not assume that a link copied while watching a video points to its author’s full profile.",
          "link": {
            "label": "Download a single Douyin video",
            "href": "/articles/download-douyin-video-iphone/"
          }
        },
        {
          "title": "Douyin and TikTok links are not interchangeable",
          "text": "Copy the original address from Douyin’s own share menu. Changing the hostname of a TikTok link does not identify the corresponding Douyin creator. After loading, check the source name and the actual returned list; the TikTok account and counts in the control illustrations are not Douyin results."
        },
        {
          "title": "The returned list defines this batch",
          "text": "The free version can load the first two pages; additional pages require VIP. Even with more pages available, a loaded list is not a guarantee of all historical works. Start with a small selection you can recognize and check the result before submitting a larger set."
        },
        {
          "title": "Keep the source file when further editing is needed",
          "text": "After downloading and checking a file, you can convert its format or resolution for the next app. A successful download and a successful save to Photos are separate checks.",
          "link": {
            "label": "Convert a downloaded video for another app",
            "href": "/articles/transcode-video-iphone/"
          }
        }
      ]
    },
    "screenshotNotice": "TikTok example of shared controls. The pictured account and counts are not Douyin results."
  },
  "batch-download-weibo-profile-iphone": {
    "title": "How to batch download Weibo profile videos on iPhone and iPad",
    "description": "Download several posts from one Weibo creator. Copy the profile link, load it in Batch, and choose the media you want to save.",
    "intro": "Download several posts from one Weibo creator. Copy the profile link, load it in Batch, and choose the media you want to save.",
    "tips": [
      {
        "title": "Check each loaded batch",
        "text": "Select what you need and load another page only as needed. Check existing downloads before resubmitting. A returned list is not a complete historical backup."
      }
    ],
    "faq": [
      {
        "question": "Why does the list contain only 16 items?",
        "answer": "Only the loaded page is shown at first. Use Load next page to retrieve more items if available."
      },
      {
        "question": "Does loading another page download it?",
        "answer": "Loading and downloading are separate. Check the selected items and tap Add to queue to create tasks."
      },
      {
        "question": "Can I download just some videos?",
        "answer": "Adjust the checkmarks. Even after filtering to Video, confirm the total selected count and the queue button before submitting."
      }
    ],
    "steps": [
      {
        "title": "Copy the Weibo profile URL",
        "text": "Open the creator’s Weibo profile, open its sharing menu, and choose the link-copying action. Copy the profile address rather than an individual post."
      },
      {
        "title": "Paste the profile URL in Batch",
        "text": "Open Extract → Batch in ClipDock, tap Paste, and check that the link points to the Weibo profile you want."
      },
      {
        "title": "Load the list and wait for results",
        "text": "Tap Load list and wait for Loading list to finish. This only retrieves selectable resources; it does not start downloading. You still need to select items and tap Add to queue."
      },
      {
        "title": "Choose videos and load another page if needed",
        "text": "Check the source and select the videos or images you want. Use the type filters and Select loaded as needed. Choose Batch quality, confirm the selected count, then tap Add to queue.",
        "sections": [
          {
            "title": "Load next page",
            "text": "Tap Load next page to retrieve more items, then review the new results and selection count. The loaded list may not include all historical or restricted posts."
          },
          {
            "title": "Filter and select media",
            "text": "All shows every media type, Video filters videos, and Image filters images. Blue checkmarks show selected items. Adjust them as needed and check the total selection and Add to queue count before submitting, even when using the Video filter."
          },
          {
            "title": "Set quality and add to queue",
            "text": "Follow download settings uses your saved quality preference. Tap Batch quality to see available options, then confirm your selection before adding the items to the queue."
          },
          {
            "title": "Posts, items, and account limits",
            "text": "Check the selected count and your account’s available downloads before submitting. Posts counts posts; items counts media files, so the totals may differ. Use Change link to switch sources."
          }
        ]
      },
      {
        "title": "Inspect the download queue in Manager",
        "text": "Open Manager to follow your downloads. Active contains queued and running tasks, Done contains completed files, and Failed contains tasks that need attention. Open a task to check its status.",
        "sections": [
          {
            "title": "Queued, downloading, and completed",
            "text": "Queued means waiting. Open completed files in Done to preview them, and check individual errors in Failed. If a file was not saved automatically, use Save to Photos to keep a copy in Photos."
          },
          {
            "title": "Check failed tasks individually",
            "text": "Open the failed task and read its error. Check the source link and your connection, then retry if appropriate. A total failure count alone does not identify the cause."
          }
        ]
      }
    ],
    "exampleNote": "The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples."
  },
  "batch-download-bilibili-profile-iphone": {
    "title": "How to batch download Bilibili creator videos on iPhone and iPad",
    "description": "Download several posts from one Bilibili creator. Copy the profile link, load it in Batch, and choose the media you want to save.",
    "intro": "Download several posts from one Bilibili creator. Copy the profile link, load it in Batch, and choose the media you want to save.",
    "tips": [
      {
        "title": "Use the actual returned list",
        "text": "A loaded profile is not guaranteed to include every historical upload or restricted item. Check what has already downloaded before submitting again."
      }
    ],
    "faq": [
      {
        "question": "Can I paste a b23.tv short URL directly?",
        "answer": "This example successfully loads a list from a b23.tv link copied from a creator profile. Confirm both the source page and the returned creator."
      },
      {
        "question": "Why are there only 20 resources?",
        "answer": "Only one page is loaded here. Use Load next page and inspect the additional resources actually returned."
      },
      {
        "question": "Should I use a profile link for collections, favorites, or multi-part videos?",
        "answer": "A profile link loads the creator’s uploads. Collections, favorites, and multi-part videos use different links. Copy the share link for the page you want and check the returned list."
      },
      {
        "question": "Is the highest quality guaranteed?",
        "answer": "No. Available quality depends on the media returned for your link. Check Batch quality before adding downloads."
      }
    ],
    "steps": [
      {
        "title": "Copy the creator’s profile share link",
        "text": "Open the creator’s Bilibili profile, open its sharing menu, and tap Copy link. Confirm that you are sharing the profile rather than a single video."
      },
      {
        "title": "Paste the profile short link in Batch",
        "text": "Open Extract → Batch in ClipDock, tap Paste, and check that the link points to the Bilibili profile you want.",
        "sections": [
          {
            "title": "Check where the short link came from",
            "text": "There is no need to rewrite this copied URL. However, the b23.tv domain alone does not distinguish a profile from an individual video. Copy from the profile and check the creator’s name after loading."
          }
        ]
      },
      {
        "title": "Load the list and wait for results",
        "text": "Tap Load list and wait for Loading list to finish. This only retrieves selectable resources; it does not start downloading. You still need to select items and tap Add to queue."
      },
      {
        "title": "Choose videos and load more uploads if needed",
        "text": "Check the source and select the videos or images you want. Use the type filters and Select loaded as needed. Choose Batch quality, confirm the selected count, then tap Add to queue.",
        "sections": [
          {
            "title": "Load next page to see more uploads",
            "text": "Tap Load next page to retrieve more items, then review the new results and selection count. The loaded list may not include all historical or restricted posts."
          },
          {
            "title": "Filter and select media",
            "text": "All shows every media type, Video filters videos, and Image filters images. Blue checkmarks show selected items. Adjust them as needed and check the total selection and Add to queue count before submitting, even when using the Video filter."
          },
          {
            "title": "Check Batch quality before submitting",
            "text": "Follow download settings uses your saved quality preference. Tap Batch quality to see available options, then confirm your selection before adding the items to the queue."
          },
          {
            "title": "Confirm creator and counts",
            "text": "Check the selected count and your account’s available downloads before submitting. Posts counts posts; items counts media files, so the totals may differ. Use Change link to switch sources."
          }
        ]
      },
      {
        "title": "Check the queue and completed results",
        "text": "Open Manager to follow your downloads. Active contains queued and running tasks, Done contains completed files, and Failed contains tasks that need attention. Open a task to check its status.",
        "sections": [
          {
            "title": "Choose long videos carefully",
            "text": "Check duration and estimated size before selecting long videos. Start with the items you need, then add more as required."
          },
          {
            "title": "Preview completed files and handle failures",
            "text": "Queued means waiting. Open completed files in Done to preview them, and check individual errors in Failed. If a file was not saved automatically, use Save to Photos to keep a copy in Photos."
          }
        ]
      }
    ],
    "exampleNote": "The screenshots show a running queue, not completion of every download or a successful Photos save. Manager totals include other tasks and are not the result count for this batch. The shown account limits and media counts are examples."
  }
};
