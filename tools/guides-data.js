/**
 * Content for the "How to cancel" guides. Every step here was checked against the service's own
 * help pages on CHECKED. When you update a guide, re-check the official page and bump CHECKED.
 * Use **double asterisks** around button and menu labels.
 */
const CHECKED = '2026-12-05';

const PLAY_SUBS = 'https://play.google.com/store/account/subscriptions';

/** Shared section for services that can also be bought through Google Play. */
const playBilled = (name) => ({
  title: 'If you pay through Google Play',
  intro: `If you subscribed to ${name} inside its Android app and pay through Google Play, cancel it in Google Play instead:`,
  steps: [
    'Open the **Play Store** app and go to your subscriptions, or visit play.google.com/store/account/subscriptions. ([Full Google Play guide](google-play-subscription))',
    `Select ${name}.`,
    'Tap **Cancel subscription** and follow the instructions.',
  ],
});

const guides = [
  {
    slug: 'netflix',
    name: 'Netflix',
    company: 'Netflix',
    teaser: 'including plans billed by Jio, Airtel or Vi',
    description:
      'How to cancel your Netflix membership in India on the website, what to do if Jio, Airtel or Vi bills you, and how long you can keep watching.',
    summary:
      'Netflix is cancelled from its Manage your membership page in a browser. Signing out or deleting the app does not cancel it. You can keep watching until the end of the period you have paid for.',
    directUrl: 'https://www.netflix.com/cancelplan',
    directLabel: 'Open Netflix’s cancel page',
    sections: [
      {
        title: 'Cancel on the Netflix website',
        steps: [
          'Go to netflix.com/cancelplan and sign in if asked.',
          'Select **Cancel**.',
          'Select **Finish Cancellation**.',
        ],
        note: 'Netflix sends a confirmation email when it is done. You can do this in your phone’s browser too.',
      },
      {
        title: 'If Jio, Airtel or Vi bills you',
        intro:
          'If there is no cancel option, open the **Membership** section at netflix.com/account. It either shows a cancel link or tells you to contact the partner that bills you.',
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You can keep watching until the end of your billing period. After that the account closes and you are not charged again.',
          'If your account is on hold because a payment failed, it closes straight away.',
          'Netflix keeps your viewing history and settings for 24 months, so you can come back later.',
        ],
      },
    ],
    sources: [
      { label: 'Netflix Help: how to cancel', url: 'https://help.netflix.com/en/node/407' },
      { label: 'Netflix Help: payment options', url: 'https://help.netflix.com/en/node/116380' },
    ],
  },
  {
    slug: 'amazon-prime',
    name: 'Amazon Prime',
    company: 'Amazon',
    teaser: 'on amazon.in, plus Google Play and refund rules',
    description:
      'How to end your Amazon Prime membership on amazon.in, what to do if you joined through Google Play, and when Amazon gives a full refund on annual Prime.',
    summary:
      'Amazon Prime is ended from the Prime membership page on amazon.in. If you joined through Google Play in the Amazon or Prime Video Android app, you have to cancel it in Google Play instead.',
    directUrl: 'https://www.amazon.in/gp/primecentral',
    directLabel: 'Open your Prime membership',
    sections: [
      {
        title: 'On amazon.in',
        steps: [
          'Open your **Amazon Prime membership** page (the button above) and sign in.',
          'Select **End membership**.',
          'Follow the on-screen instructions to confirm.',
        ],
      },
      {
        ...playBilled('Amazon Prime'),
        intro:
          'If you signed up through Google Play in the Amazon shopping app or the Prime Video app, Amazon cannot cancel or refund it for you. Cancel it in Google Play:',
      },
      {
        title: 'If you pay through a banking app',
        intro: 'If you set up Prime through Bharat Connect (BBPS) or your bank’s app, stop it in that app. Amazon does not refund these.',
      },
      {
        title: 'Refunds',
        bullets: [
          'Annual Prime, Prime Lite and Prime Shopping Edition: you get a full refund if you have not used any Prime benefits or made eligible purchases since your last charge. Otherwise there is no refund.',
          'Joined through Google Play: you can ask Google Play for a refund within 48 hours.',
        ],
      },
    ],
    sources: [
      { label: 'Amazon.in Help: end your Prime membership', url: 'https://www.amazon.in/gp/help/customer/display.html?nodeId=GTJQ7QZY7QL2HK4Y' },
      { label: 'Amazon Prime terms', url: 'https://www.amazon.in/gp/help/customer/display.html?nodeId=G2B9L3YR7LR8J4XP' },
    ],
  },
  {
    slug: 'jiohotstar',
    name: 'JioHotstar',
    company: 'JioStar',
    teaser: 'stop auto-renewal in the app, and what to do for Jio or Airtel plans',
    description:
      'How to stop JioHotstar auto-renewal in the app or browser, cancel a Google Play, iPhone or UPI Autopay subscription, and what happens to plans that came with a Jio, Airtel or Vi recharge.',
    summary:
      'Cancelling JioHotstar means turning off auto-renewal. You keep watching until your plan ends, and JioHotstar does not refund the rest of the period. Plans that came free with a recharge simply expire.',
    sections: [
      {
        title: 'In the JioHotstar app or browser',
        intro: 'For plans you paid for directly by card, net banking, Paytm or UPI. Update the app first.',
        steps: [
          'Open **My Space**.',
          'Go to **Help & Settings**.',
          'Open **Account Settings** (in a browser it is called **Subscriptions & Devices**).',
          'Select **Cancel**. A pop-up shows how long your plan is valid.',
          'Select **Cancel Auto renewal**.',
        ],
        note: 'JioHotstar says the change can take up to 24 hours.',
      },
      {
        ...playBilled('JioHotstar'),
        intro: 'If Google Play bills you, you cannot cancel inside the JioHotstar app. Cancel it in Google Play:',
      },
      {
        title: 'Other ways you might be paying',
        bullets: [
          'iPhone (billed by Apple): cancel it in your iPhone settings. See [how to cancel an Apple subscription](apple-subscription).',
          'UPI Autopay: you can also revoke the Autopay mandate in your UPI app. The subscription then stops after the current cycle.',
          'Came with a Jio, Airtel, Vi or BSNL recharge, or a Flipkart coupon: nothing to cancel. These plans expire on their own. Contact the provider for anything else.',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You can watch until the end of your current billing period.',
          'JioHotstar says all plans are non-refundable, with no credit for unused days.',
        ],
      },
    ],
    sources: [
      { label: 'JioHotstar Help: cancel your subscription', url: 'https://help.hotstar.com/in/en/support/solutions/articles/61000278411' },
      { label: 'JioHotstar Help: partner plans', url: 'https://help.hotstar.com/in/en/support/solutions/articles/61000278426' },
    ],
  },
  {
    slug: 'spotify',
    name: 'Spotify Premium',
    company: 'Spotify',
    teaser: 'Individual, Duo and Family plans',
    description:
      'How to cancel Spotify Premium in India from your account page, who can cancel a Family or Duo plan, and what happens to your playlists afterwards.',
    summary:
      'Spotify Premium is cancelled from your account page in a browser. Your playlists stay, and you keep Premium until your next billing date before switching to the free plan.',
    directUrl: 'https://www.spotify.com/account/',
    directLabel: 'Open your Spotify account',
    sections: [
      {
        title: 'On your Spotify account page',
        steps: [
          'Go to spotify.com/account and sign in.',
          'Select **Cancel plan**. It is under **Your plan** at the top, or under **Manage your plan**.',
          'Continue until you see the confirmation message.',
        ],
      },
      {
        title: 'Family, Duo and partner plans',
        bullets: [
          'Only the plan manager can cancel a Family or Duo plan. If a member follows these steps, they just leave the plan.',
          'Billed by a mobile or internet provider: if there is no option to change your plan, check **Payment** at spotify.com/account/subscription/manage to see who to contact.',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You keep Premium until your next billing date, then your account switches to the free plan. Your playlists and saved music stay.',
          'If you cancel a free trial, you switch to the free plan straight away.',
          'Spotify does not refund the current period, and cannot refund payments made through a partner.',
        ],
      },
    ],
    sources: [
      { label: 'Spotify Support: cancel Premium', url: 'https://support.spotify.com/in-en/article/cancel-premium/' },
      { label: 'Spotify refund policy', url: 'https://support.spotify.com/in-en/article/refund-policy/' },
    ],
  },
  {
    slug: 'google-play-subscription',
    name: 'a Google Play subscription',
    company: 'Google',
    teaser: 'any app subscription you pay for through the Play Store',
    description:
      'How to cancel any subscription you pay for through Google Play on Android or a computer, what happens after you cancel, and a note on UPI Autopay in India.',
    summary:
      'Any subscription you started inside an Android app and pay for through Google Play is cancelled in Google Play, not in the app. Uninstalling the app does not cancel it.',
    directUrl: PLAY_SUBS,
    directLabel: 'Open your Google Play subscriptions',
    sections: [
      {
        title: 'On your Android phone',
        steps: [
          'Open your subscriptions in Google Play (the button above opens them).',
          'Select the subscription you want to stop.',
          'Tap **Cancel subscription**.',
          'Follow the instructions to confirm.',
        ],
      },
      {
        title: 'On a computer',
        steps: [
          'Go to play.google.com/store/account/subscriptions and sign in.',
          'Click **Manage** next to the subscription.',
          'Click **Cancel subscription**.',
          'Choose a reason and click **Continue**.',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You keep access for the time you have already paid for. A yearly plan cancelled in July stays active until the end of that year.',
          'Uninstalling the app does not cancel the subscription.',
          'Past payments are generally not refunded, though Google lists some exceptions in its refund policy.',
          'In India, a subscription paid with **UPI Autopay** may still show as active until the billing period ends, even after you cancel.',
        ],
      },
    ],
    sources: [
      { label: 'Google Play Help', url: 'https://support.google.com/googleplay/answer/7018481' },
      { label: 'Google Play refund policy', url: 'https://support.google.com/googleplay/answer/2479637' },
    ],
  },
  {
    slug: 'chatgpt-plus',
    name: 'ChatGPT Plus',
    company: 'OpenAI',
    teaser: 'on the website, iPhone or Android',
    description:
      'How to cancel ChatGPT Plus on chatgpt.com, in the iPhone app or in the Android app, and what OpenAI says about access and refunds after cancelling.',
    summary:
      'Where you cancel ChatGPT Plus depends on where you bought it: on chatgpt.com, through Apple on an iPhone, or through Google Play on Android. Deleting the app or your account does not cancel an Apple or Google Play subscription.',
    sections: [
      {
        title: 'Bought on chatgpt.com',
        steps: [
          'Sign in to ChatGPT.',
          'Open the account menu and select **Settings**.',
          'Select **Billing**.',
          'Under **Cancel plan**, select **Cancel**.',
        ],
        note: 'If you cannot see the billing options, OpenAI suggests signing in to the same account in a different browser.',
      },
      {
        title: 'Bought in the iPhone app',
        intro: 'These subscriptions are billed by Apple and cannot be cancelled on chatgpt.com.',
        steps: [
          'Open the iPhone **Settings** app and tap your name.',
          'Tap **Subscriptions**, then **ChatGPT**.',
          'Tap **Cancel Subscription** and confirm.',
        ],
      },
      playBilled('ChatGPT'),
      {
        title: 'What happens after you cancel',
        bullets: [
          'Plus features stay available until the end of the period you have paid for.',
          'Cancel at least 24 hours before your next billing date to avoid that charge.',
          'Cancelling does not refund earlier payments. OpenAI says payments are generally non-refundable.',
          'Purchases made through Apple are refunded by Apple, not OpenAI.',
        ],
      },
    ],
    sources: [
      { label: 'OpenAI Help Center', url: 'https://help.openai.com/en/articles/7232927-how-do-i-cancel-my-chatgpt-plus-subscription' },
    ],
  },
  {
    slug: 'apple-subscription',
    name: 'an Apple subscription on iPhone',
    company: 'Apple',
    teaser: 'Apple Music, iCloud+ and App Store subscriptions',
    description:
      'How to cancel Apple Music, iCloud+ or any App Store subscription from your iPhone, and how to ask Apple for a refund.',
    summary:
      'Apple Music, iCloud+ and subscriptions you bought through the App Store are all cancelled from the Subscriptions list in your iPhone settings.',
    directUrl: 'https://account.apple.com/account/manage/section/subscriptions',
    directLabel: 'Manage subscriptions on the web',
    sections: [
      {
        title: 'On your iPhone',
        steps: [
          'Open **Settings** and tap your name.',
          'Tap **Subscriptions**.',
          'Tap the subscription you want to stop.',
          'Tap **Cancel Subscription**. You may need to scroll down to see it.',
        ],
        note: 'No Cancel button, or an expiry date shown in red? Then the subscription is already cancelled.',
      },
      {
        title: 'iCloud+ on older iPhones',
        intro:
          'On iOS 18.4 and later, iCloud+ is in the same Subscriptions list. On earlier versions, go to **Settings** › your name › **iCloud**, then **Manage Plan** (iOS 18 to 18.3) or **Manage Account Storage** (iOS 17 and earlier), and choose **Downgrade Options**.',
      },
      {
        title: 'Refunds and family members',
        bullets: [
          'iCloud+ changes take effect when the current billing period ends.',
          'To ask for a refund, go to reportaproblem.apple.com, choose **Request a refund** and follow the steps. Apple decides each request.',
          'You cannot cancel a family member’s subscription. The person whose Apple Account is on the receipt has to do it.',
        ],
      },
    ],
    sources: [
      { label: 'Apple Support: cancel a subscription', url: 'https://support.apple.com/en-in/118428' },
      { label: 'Apple Support: iCloud+', url: 'https://support.apple.com/en-in/108318' },
      { label: 'Apple Support: refunds', url: 'https://support.apple.com/en-in/118223' },
    ],
  },
  {
    slug: 'microsoft-365',
    name: 'Microsoft 365',
    company: 'Microsoft',
    teaser: 'Personal and Family plans, plus refund rules in India',
    description:
      'How to cancel a Microsoft 365 Personal or Family subscription, when Microsoft gives a refund, and what happens to your OneDrive storage.',
    summary:
      'Microsoft 365 bought from Microsoft is cancelled on your Microsoft account page. If you bought it through Apple, Google Play or a shop, cancel it with them instead.',
    directUrl: 'https://account.microsoft.com/services/microsoft365',
    directLabel: 'Open your Microsoft 365 subscription',
    sections: [
      {
        title: 'Cancel on your Microsoft account',
        steps: [
          'Go to account.microsoft.com/services/microsoft365 and sign in with the account you used to buy it.',
          'Select **Cancel subscription** (it may say **Upgrade or Cancel**).',
          'Read the **Please review** section at the top.',
          'At the bottom, select **I don’t want my subscription**.',
        ],
        note: 'If you see **Turn on recurring billing** instead, the subscription is already set to end and will not charge you again.',
      },
      {
        title: 'Refunds and storage',
        bullets: [
          'You usually keep access until the end of the current billing period, unless you get a refund.',
          'Microsoft may refund you if you cancel within 30 days of your first purchase, or within 30 days of a renewal charge (once per account per product). It decides this automatically while you cancel.',
          'Prorated refunds are not available in India.',
          'After it ends, your free storage drops to 5 GB in OneDrive and 15 GB in Outlook.com. If you stay over the limit, OneDrive files may be deleted after 6 months.',
        ],
      },
    ],
    sources: [
      { label: 'Microsoft Support: cancel Microsoft 365', url: 'https://support.microsoft.com/en-us/accounts-billing/subscriptions/cancel-a-microsoft-365-subscription' },
      { label: 'Microsoft refund policy', url: 'https://support.microsoft.com/en-us/accounts-billing/subscriptions/microsoft-subscription-refund-policy' },
    ],
  },
  {
    slug: 'youtube-premium',
    name: 'YouTube Premium',
    company: 'Google',
    teaser: 'and YouTube Music Premium, on the web or Android',
    description:
      'How to cancel YouTube Premium or YouTube Music Premium on a computer or in the Android app, and what happens to your benefits after cancelling.',
    summary:
      'YouTube Premium and YouTube Music Premium are cancelled from your paid memberships page. Your benefits continue until the end of the billing period you have paid for.',
    directUrl: 'https://www.youtube.com/paid_memberships',
    directLabel: 'Open your YouTube memberships',
    sections: [
      {
        title: 'On a computer',
        steps: [
          'Go to youtube.com/paid_memberships and sign in.',
          'Click **Manage membership**.',
          'Click **Deactivate**, then **Continue**.',
          'Pick a reason and click **Next**.',
          'Click **Yes, cancel**.',
        ],
      },
      {
        title: 'In the YouTube Android app',
        steps: [
          'Tap your profile picture, then **Paid memberships**.',
          'Tap the membership you want to stop.',
          'Tap **Continue**.',
          'Pick a reason and tap **Next**.',
          'Tap **Yes, cancel**.',
        ],
      },
      {
        title: 'If you joined from an iPhone or through Google Play',
        bullets: [
          'Joined in the iPhone app: cancel it in your Apple account settings. See [how to cancel an Apple subscription](apple-subscription).',
          'Billed by Google Play: cancel it in Google Play. See [how to cancel a Google Play subscription](google-play-subscription).',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'You will not be charged again.',
          'Premium benefits continue until the end of your current billing period.',
          'YouTube also offers to pause the membership instead, if you only need a break.',
        ],
      },
    ],
    sources: [{ label: 'YouTube Help', url: 'https://support.google.com/youtube/answer/6308278' }],
  },
  {
    slug: 'google-one',
    name: 'Google One',
    company: 'Google',
    teaser: 'storage plans, and what happens when you drop back to 15 GB',
    description:
      'How to cancel a Google One storage plan on the web or in the Android app, and what happens to Gmail, Drive and Photos if you are over 15 GB afterwards.',
    summary:
      'A Google One plan is cancelled from Google One settings on the web or in the app. Before you cancel, check how much storage you use: above 15 GB, Gmail, Drive and Photos stop working normally.',
    directUrl: 'https://one.google.com/',
    directLabel: 'Open Google One',
    sections: [
      {
        title: 'On a computer',
        steps: [
          'Go to one.google.com and sign in.',
          'Click the **Settings** icon.',
          'Click **Cancel membership**, then **Cancel membership** again to confirm.',
        ],
      },
      {
        title: 'In the Google One Android app',
        steps: [
          'Open the Google One app.',
          'Tap **Menu**, then **Settings**.',
          'Tap **Cancel membership**, then **Cancel membership** again.',
        ],
      },
      {
        title: 'If you pay through Apple or a partner',
        bullets: [
          'Signed up on an iPhone: cancel in the App Store under **Subscriptions** › **Google One**. You cannot change it from the Android app.',
          'Paying through a phone or internet provider: cancel in the Google One app or with that provider. The provider handles any refund.',
        ],
      },
      {
        title: 'What happens after you cancel',
        bullets: [
          'Your plan’s benefits last until the end of the billing cycle, then your storage drops to the free 15 GB.',
          'If you use more than 15 GB, Gmail stops sending and receiving email, Drive stops syncing and Photos stops backing up until you free up space.',
          'Google says storage plans are non-refundable in most countries.',
        ],
      },
    ],
    sources: [
      { label: 'Google One Help', url: 'https://support.google.com/googleone/answer/9056360' },
      { label: 'Google One Help: other billing', url: 'https://support.google.com/googleone/answer/15801606' },
    ],
  },
  {
    slug: 'zee5',
    name: 'ZEE5',
    company: 'ZEE5',
    teaser: 'stop auto-renewal on the web, Android or iPhone',
    description:
      'How to stop ZEE5 auto-renewal on the website, in the Android app or on an iPhone, and what ZEE5’s terms say about refunds.',
    summary:
      'Cancelling ZEE5 means turning off auto-renewal. You keep watching until your current plan runs out, and ZEE5 does not refund the unused time.',
    sections: [
      {
        title: 'On the ZEE5 website',
        steps: [
          'Sign in at zee5.com.',
          'Open **Profile**, then **Control Center**.',
          'Go to **Account Management** › **My Subscription**.',
          'Select **Cancel Renewal** (it may say **Cancel Subscription**) and confirm.',
        ],
      },
      {
        title: 'In the ZEE5 Android app',
        steps: [
          'Tap **Profile**, then **Control Center**.',
          'Tap **Plans & Rentals**, then **Manage Subscription**.',
          'Tap **Cancel Subscription**.',
        ],
        note: 'If it does not work in the app, ZEE5 suggests doing it from a computer browser instead.',
      },
      {
        title: 'On iPhone or iPad',
        intro:
          'If you pay through Apple, open **Settings** › your name › **Subscriptions**, choose ZEE5 and tap **Cancel Subscription**.',
      },
      {
        title: 'Refunds and help',
        bullets: [
          'Your access ends when the current subscription term runs out.',
          'ZEE5’s terms say there is no refund for the unused part of a plan.',
          'Stuck? ZEE5 support: support.in@zee5.com or 080-4226-5555.',
        ],
      },
    ],
    sources: [
      { label: 'ZEE5 Help Center', url: 'https://helpcenter.zee5.com/portal/en/kb/articles/how-do-i-cancel-auto-renewal-of-my-subscription' },
      { label: 'ZEE5 terms of use', url: 'https://www.zee5.com/termsofuse' },
    ],
  },
  {
    slug: 'sonyliv',
    name: 'SonyLIV',
    company: 'Sony Pictures Networks India',
    teaser: 'by how you pay: Google Play, Apple, Amazon, ACT or mobile bill',
    description:
      'How to cancel SonyLIV in India depending on how you pay: Google Play, Apple, Amazon, ACT Fibernet or your mobile operator bill.',
    summary:
      'How you cancel SonyLIV depends on who bills you. SonyLIV’s own cancel page gives a different route for each payment method.',
    directUrl: 'https://www.sonyliv.com/cancelsubscription',
    directLabel: 'SonyLIV’s cancel page',
    sections: [
      playBilled('SonyLIV'),
      {
        title: 'If you pay through Apple',
        intro:
          'Cancel it from the Subscriptions list in your iPhone settings. See [how to cancel an Apple subscription](apple-subscription) for the current steps.',
      },
      {
        title: 'If you pay through Amazon',
        steps: [
          'In your Amazon account, go to **Your Memberships and Subscriptions**.',
          'Select **Manage Subscription** next to SonyLIV.',
          'Follow the link under **Advance Controls** to the main subscription page.',
          'Open the **Actions** menu next to SonyLIV and choose **Turn off auto-renewal**.',
        ],
      },
      {
        title: 'If it is on your mobile bill',
        intro:
          'Send an SMS with the word **STOP** to **155223**, then follow the instructions your operator sends back. SonyLIV says this SMS is free in India.',
      },
      {
        title: 'If it came with ACT Fibernet',
        intro: 'Contact ACT to deactivate it.',
      },
      {
        title: 'If you paid SonyLIV directly',
        intro:
          'SonyLIV’s cancel page does not list steps for plans bought on sonyliv.com with a card or UPI. Use the chat on SonyLIV’s help site (help.sonyliv.com) and ask them to stop auto-renewal.',
      },
    ],
    sources: [{ label: 'SonyLIV: cancel subscription', url: 'https://www.sonyliv.com/cancelsubscription' }],
  },
];

module.exports = { CHECKED, guides, playBilled };
