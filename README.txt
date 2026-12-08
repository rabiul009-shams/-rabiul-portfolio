MD. RABIUL ISLAM — GREEN PORTFOLIO UPDATE
ব্যবহার ও আপডেট করার নির্দেশনা
হালনাগাদ: ৮ ডিসেম্বর ২০২৬

১. এই সংস্করণে কী আছে

তোমার পাঠানো মূল ZIP-এর green/dark ডিজাইন ও নিজের portrait-সহ hero অংশ রেখে ওয়েবসাইট আপডেট করা হয়েছে। Spacing, typography ও section-গুলোর বিন্যাস গুছিয়ে দেওয়া হয়েছে। মূল portrait ফাইলগুলো অপরিবর্তিত আছে। Heading-এ Space Grotesk এবং body text-এ DM Sans ব্যবহার করা হয়েছে; font ও তাদের license ফাইল ZIP-এর মধ্যেই আছে।

“Tools I work with” সেকশনে এই ১১টি সফটওয়্যার আইকনসহ আছে:

• Adobe Photoshop
• Adobe Illustrator
• Adobe After Effects
• Adobe Substance 3D Painter
• Autodesk Maya
• Autodesk 3ds Max
• RizomUV
• Figma
• Canva
• Moho
• Adobe Substance 3D Stager

All tools-এ সব ১১টি, Design-এ ৪টি, 3D & texturing-এ ৫টি এবং Motion-এ ২টি সফটওয়্যার দেখা যায়।

Hero ও Contact অংশে LinkedIn, GitHub, Behance, ArtStation, YouTube এবং Instagram-এর জন্য জায়গা রাখা আছে। URL খালি থাকলে “Coming soon” দেখা যায়। পরে নিজের সঠিক link বসালে “View profile” থেকে profile খোলা যায়।


২. কম্পিউটারে ওয়েবসাইট দেখো

ZIP ফাইলে ডান ক্লিক করে Extract All বেছে নাও। বের হওয়া ফোল্ডারে index.html ডাবল ক্লিক করে Chrome-এ খোলো। সাধারণ preview-এর জন্য Node.js, npm বা অন্য package ইনস্টল করতে হবে না।

ZIP-এর ভেতর থেকে সরাসরি HTML খুলো না। index.html, style.css, script.js, content.js এবং assets ফোল্ডার একসঙ্গে রাখবে। ছবি, icon বা font ঠিকমতো না এলে আগে ফাইলগুলো একই ফোল্ডারে আছে কি না দেখো।


৩. কোন ফাইলে কী আছে

index.html — পেজের লেখা, section, portrait ও software cards।
style.css — রং, typography, spacing এবং ছোট-বড় screen-এর layout।
script.js — menu, software filters, social profile ও অন্য interactive আচরণ।
content.js — নিজের email, social link এবং নতুন project যোগ করার জায়গা।
assets — নিজের ছবি, software icons, favicon, local fonts এবং পরে যোগ করা project image।
vercel.json — এই static website-এর deployment settings।
robots.txt ও sitemap.xml — সার্চ ইঞ্জিনের জন্য website address-এর তথ্য।


৪. নিজের account link ও email বসাও

content.js ফাইলে ডান ক্লিক করে Open with → Notepad বেছে নাও। VS Code থাকলে সেটিও ব্যবহার করতে পারো। ফাইলের মন্তব্যগুলো বাংলায় লেখা আছে। নিজের তথ্য পরে যোগ করার জন্য email, social URL এবং অতিরিক্ত project-এর মান খালি রাখা হয়েছে।

Social links: socials-এর মধ্যে ছয়টি account-এর নাম আগে থেকেই আছে। যে account-এর link বসাতে চাও, তার url: ""-এর খালি উদ্ধৃতির মধ্যে নিজের সম্পূর্ণ https:// profile URL লেখো। তালিকায় থাকা account-এর জন্য নতুন object বানাতে হবে না।

URL খালি থাকলে “Coming soon” দেখা যাবে এবং সেটি কোনো profile খুলবে না। সঠিক URL বসালে “View profile” link দেখা যাবে। content.js-এ একই account-এর link একবার বদলালেই hero ও Contact-এর সংশ্লিষ্ট জায়গায় সেই তথ্য ব্যবহার হবে। অন্য account যোগ করতে label ও url দিয়ে নতুন object যোগ করা যায়।

Email: email: ""-এর খালি উদ্ধৃতির মধ্যে নিজের আসল email address লিখবে। উদাহরণের ঠিকানা বসাবে না।

পরিবর্তনের পরে Ctrl+S দিয়ে Save করে Chrome-এ Refresh করো। ফাইলের নাম যেন content.js.txt হয়ে না যায়। উদ্ধৃতি, বন্ধনী ও comma ঠিক রাখবে।


৫. নিজের কাজ যোগ করো

নিজের কাজের ছবি assets ফোল্ডারে রাখো। content.js-এর projects: []-এ মন্তব্যে দেওয়া ফরম্যাট অনুসারে project যোগ করো। title ও image প্রয়োজন; category, summary, imageAlt এবং কাজ দেখার url-ও দেওয়া যায়।

image-এ নিজের ছবির সঠিক path লিখবে। imageAlt-এ ছবিতে কী দেখা যাচ্ছে তা সংক্ষেপে লেখো। কাজের online link না থাকলে url খালি রাখো। একাধিক project-এর object-এর মাঝে comma থাকবে। নিজের কাজ যোগ করার আগে projects: [] খালি রাখা যায়।

Software cards-এর নাম বা বিন্যাস বদলাতে index.html-এর software skills অংশ সম্পাদনা করবে। Icon ফাইলগুলো assets/software ফোল্ডারে আছে।

Email link দর্শকের mail app-এ draft খোলে; নিজে থেকে email পাঠায় না। এই static সংস্করণে server-এ message জমা দেওয়ার contact form বা email পাঠানোর backend নেই।


৬. আগের Vercel website আপডেট করো

এই পদ্ধতিতে GitHub repository দরকার নেই। নিজের Vercel account ও বর্তমান সঠিক project নির্বাচন করবে। Project-এর নাম Dashboard থেকে দেখে নাও; domain দেখে নাম অনুমান করবে না।

Deploy command চালাতে Node.js দরকার। না থাকলে https://nodejs.org/ থেকে ইনস্টল করো। শুধু index.html-এর local preview দেখতে এটি লাগে না।

Windows File Explorer-এ যে extracted ফোল্ডারে index.html আছে, সেটি খোলো। ওপরের address bar-এ cmd লিখে Enter চাপো। তারপর একে একে চালাও:

    npm install -g vercel
    vercel login
    vercel link

বর্তমান website যে account/team-এ আছে, সেটি নির্বাচন করো। Existing project-এর সঙ্গে link করার অপশন বেছে নিয়ে তোমার আগের portfolio project নির্বাচন করো।

vercel.json-এ Framework Other, খালি Build Command, খালি Install Command এবং Output Directory "." দেওয়া আছে। Source ফাইলগুলো root-এ থাকায় Vercel project-এর Settings → Build and Deployment-এ Root Directory খালি/root হওয়া দরকার। পুরোনো subfolder সেট করা থাকলে ঠিক করে নাও। এই সাইটের জন্য npm run build লাগে না।

প্রথমে preview তৈরি করো:

    vercel deploy

পাওয়া preview link খুলে ছবি, software icons, filters, menu এবং নিজের বসানো link দেখে নাও। সব ঠিক থাকলে live version আপডেট করো:

    vercel deploy --prod

সঠিক existing project link করা থাকলে শেষ command-টি তার production domain আপডেট করবে। ভবিষ্যতে পরিবর্তন করলে একইভাবে preview দেখে production-এ deploy করবে।

অন্য domain ব্যবহার করলে index.html-এর canonical, Open Graph ও অন্যান্য website URL এবং robots.txt/sitemap.xml-এর address-ও বদলাবে। বর্তমানে তোমার দেওয়া mdrabiulislam.vercel.app address ব্যবহার করা হয়েছে।

এই আপডেট তৈরি করা হয়েছে; Vercel-এ production deploy করা হয়নি।


৭. ফাইলের সূত্র ও license

Software icon-এর সঠিক source URL ও provider-এর তথ্য assets/software/SOURCES.txt-এ আছে। Devicon থেকে নেওয়া vector icon-এর সঙ্গে assets/software/Devicon-LICENSE.txt দেওয়া আছে। Product names ও marks সংশ্লিষ্ট মালিকদের।

Space Grotesk ও DM Sans font এবং তাদের license assets/fonts ফোল্ডারে আছে। Source বা font files বিতরণ করলে সংশ্লিষ্ট license-ও রাখবে।


৮. যাচাইয়ের তথ্য

Chrome desktop browser-এ মূল ছবি, hero, About, software cards, creative directions ও Contact অংশ দেখা হয়েছে। Software filter-এ Design ৪টি, 3D & texturing ৫টি, Motion ২টি এবং All tools ১১টি দেখা যায়। Mobile menu খোলা ও section বেছে নিলে বন্ধ হওয়া, portrait glow চালু/বন্ধ এবং navigation পরীক্ষা করা হয়েছে।

320, 390, 768, 1024 ও 1440 CSS-pixel বাইরের প্রস্থের preview frame-এ horizontal overflow পাওয়া যায়নি। এগুলো desktop browser-এর width simulation; physical phone বা Safari/Firefox-এ পরীক্ষা করা হয়নি।

খালি URL-এ hero ও Contact—দুই জায়গাতেই ছয়টি করে Coming soon slot থাকে। আলাদা স্থানীয় test configuration দিয়ে একই profile URL দুই জায়গায় active হওয়া, invalid URL nonlink থাকা, email button ও copy action এবং project card দেখা পরীক্ষা করা হয়েছে। সেই test তথ্য final files-এ নেই। JavaScript ছাড়া মূল লেখা, navigation, ছবি, ১১টি software card এবং social slots দেখা যায়।

তোমার দেওয়া ZIP-এর দুইটি portrait file অপরিবর্তিত আছে।

আলাদা Preview HTML ফাইলের ছবি, font, layout ও software filter-ও পরীক্ষা করা হয়েছে। ওই এক ফাইলের মধ্যেই CSS, JavaScript, দুইটি font এবং ১২টি ব্যবহৃত image সংযুক্ত আছে। ZIP-এ সম্পাদনার সুবিধার জন্য source files আলাদা রাখা হয়েছে।


৯. অফিসিয়াল deployment নির্দেশনা

Vercel CLI:
https://vercel.com/docs/cli

Login ও existing project link:
https://vercel.com/docs/cli/login
https://vercel.com/docs/cli/link

Preview ও production deployment:
https://vercel.com/docs/projects/deploy-from-cli

Static build ও configuration:
https://vercel.com/docs/builds/configure-a-build
https://vercel.com/docs/project-configuration/vercel-json
