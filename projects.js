/*
 * Project data. The work grid, filters, and project pages are all built from this list.
 *
 * To add a project, copy an entry and edit it. Only `id`, `title`, `category`, and
 * `summary` are required. The page lives at  matthewneuffer.com/#project/<id>.
 *
 *   id        url-safe slug, unique
 *   title     project name
 *   category  'xr' | 'ar' | 'web' | 'play' | 'design'  (see CATEGORIES below)
 *   summary   one or two sentences, shown on the card and at the top of the page
 *   org       who it was for or where it was built (optional)
 *   year      e.g. '2025' or '2024–25' (optional)
 *   feature   optional gallery illustration, order, display title, medium and introduction
 *   cover     { src, fit: 'cover' | 'contain', alt, caption } — omit for a text-only card
 *   coverText ['Unity', 'OpenXR', ...]  — lines set as a typographic cover when there is no image
 *   tools     ['Unity', 'OpenXR', ...]
 *   specs     [['Engine', 'Unreal Engine 5'], ...]  — key/value table on the page
 *   links     [{ label: 'Open the live site', href: 'https://...' }]
 *   body      content blocks, rendered in order:
 *               { type: 'text',    text: '...' }               (a paragraph; use \n\n for more)
 *               { type: 'heading', text: '...' }
 *               { type: 'list',    items: ['...', '...'] }
 *               { type: 'image',   src: '...', alt: '...', caption: '...' }
 *               { type: 'gallery', images: ['a.jpg', { src: 'b.jpg', alt: '...' }] }
 *               { type: 'video',   youtube: 'VIDEO_ID', title: '...' }
 *               { type: 'video',   src: 'videos/clip.mp4', poster: '...' }   (self-hosted)
 *               { type: 'embed',   url: 'https://...', height: 640, title: '...' }
 */

const CATEGORIES = {
    xr: { label: 'VR & mixed reality' },
    ar: { label: 'Augmented reality' },
    web: { label: 'Web & real-time 3D' },
    play: { label: 'Games & interaction' },
    design: { label: '3D renders & design' }
};

const PROJECTS = [
    // ───────────────────────────── VR & MR
    {
        id: 'mattseye',
        feature: {
            order: 0,
            art: 'images/gallery/mattseye.webp',
            title: 'MattsEye',
            medium: 'Mixed reality · Spatial mapping',
            intro: 'A shared 3D map built from multiple points of view. MattsEye brings iPhone scans and Meta Quest 3 headsets together in one live environment.',
            showDemo: true
        },
        title: 'MattsEye',
        category: 'xr',
        cover: { src: 'images/web/mattseye.png', alt: 'MattsEye title card with compass markings and a circular shared-space dial' },
        summary: 'A recreation of Anduril’s EagleEye demo that connects iPhones and headsets in one shared spatial environment. Aligned point clouds, people and object detection, and a tabletop map bring multiple devices’ views together.',
        tools: ['Unity', 'Web server', 'iPhone', 'Meta Quest 3', 'LiDAR / depth sensing', 'Monocular cameras', 'GPS / compass'],
        specs: [
            ['Devices', 'Multiple iPhones and Meta Quest 3 headsets'],
            ['Architecture', 'Cloud web server, iPhone app, Unity app on Quest 3'],
            ['Spatial capture', 'Depth sensors and LiDAR, with support for monocular cameras'],
            ['Coordination', 'Central server, point-cloud alignment, device localization'],
            ['Map anchoring', 'GPS and compass data from phone scans'],
            ['Reference', 'Anduril’s EagleEye demonstration']
        ],
        links: [
            { label: 'Watch the demo', href: 'https://youtu.be/ekdhi5mOKr4' },
            { label: 'Inspiration: Anduril’s EagleEye', href: 'https://www.youtube.com/watch?v=x9B02pFKpJo' }
        ],
        body: [
            { type: 'heading', text: 'Credit and inspiration' },
            { type: 'text', text: 'I recreated the features shown in Anduril Industries’ “EagleEye: Superpowers For Superheroes” demonstration as a system that connects multiple phones and headsets to the same environment. The original video is linked above as the reference and inspiration for MattsEye. Each device contributes a point cloud, giving the central environment a spatial view assembled from multiple perspectives.' },
            { type: 'heading', text: 'Device apps and cloud coordination' },
            { type: 'text', text: 'The cloud side runs on a web server. An iPhone app handles the phone side, while a Unity app runs on Meta Quest 3. Both connect to the central environment so phone and headset scans contribute to the same spatial view.' },
            { type: 'heading', text: 'From device scans to a shared environment' },
            { type: 'text', text: 'Devices capture point clouds using depth sensors and LiDAR; the system also supports monocular cameras. Those scans are sent to a central server, aligned with one another, and used to localize each device within the shared environment.' },
            { type: 'heading', text: 'Shared awareness and map views' },
            {
                type: 'list', items: [
                    'People and object detection add context to the environment. People seen by one connected device appear on the others, including through-wall overlays when another device has line of sight.',
                    'A central overview shows the environment from above, with tracked devices and detections placed on a map.',
                    'A tabletop tactical map supports planning and inspection of the scanned environment.',
                    'Phone GPS and compass data anchor scans to their geographic location and orientation, so the same scans appear in place on the tabletop map.'
                ]
            },
            { type: 'heading', text: 'Shared tools and saved sites' },
            { type: 'text', text: 'A live web dashboard brings together the scanned environment, device positions, movement trails, and people tracks. Shared markers and measurements let users annotate the same space from the phone, headset, or browser. Maps can be saved as sites and revisited, with new scans extending the existing environment.' },
            { type: 'video', youtube: 'hP5raTcAusw', title: 'MattsEye multi-device spatial mapping and tabletop demo' }
        ]
    },
    {
        id: 'sneak-a-snack',
        feature: {
            order: 2,
            art: 'images/gallery/camp.webp',
            title: 'Sneak-A-Snack',
            medium: 'Meta Quest · Co-op game',
            intro: 'Two campers, one snack heist. Use hand shadows on a tent wall to tell your partner what to steal from the camp canteen.'
        },
        title: 'Sneak-A-Snack',
        category: 'xr',
        org: 'Meta VR Start Developer Competition 2026',
        year: '2026',
        cover: { src: 'images/web/sneak-a-snack.jpg', alt: 'Sneak-A-Snack title art: a pillowcase full of snacks in front of a glowing tent with a hand shadow on it' },
        summary: 'A two-player, hands-only co-op game for Meta Quest where you can only talk through the shadows of your hands. One camper makes shadow puppets on the tent wall; the other reads them and sneaks the right snacks out of the camp canteen.',
        tools: ['Unity 6', 'Meta XR SDK', 'Interaction SDK', 'Netcode for GameObjects', 'Vivox', 'Blender', 'WebXR'],
        specs: [
            ['Platform', 'Meta Quest, Unity 6 with Meta XR SDK'],
            ['Input', 'Hands only, with high-frequency hand tracking and microgestures'],
            ['Players', 'Two-player online co-op by room code, local Wi-Fi, or Meta friend invite'],
            ['Multiplayer', 'Meta Multiplayer Building Blocks, Netcode for GameObjects, Lobby and Relay'],
            ['Voice', 'Vivox, with microphones gated by game phase'],
            ['Prototype', 'Built first in WebXR with three.js, then ported to Unity']
        ],
        links: [
            { label: 'Watch the trailer', href: 'https://youtu.be/CUzi74dLO7Q' },
            { label: 'Get it on Meta Quest', href: 'https://www.meta.com/s/8ESkb8Ubw' },
            { label: 'Read the Devpost write-up', href: 'https://devpost.com/software/sneak-a-snack' }
        ],
        body: [
            { type: 'video', youtube: 'CUzi74dLO7Q', title: 'Sneak-A-Snack trailer' },
            { type: 'text', text: 'Every kid who has been to summer camp knows the canteen is where the good stuff is, and that after lights-out you have to be quiet. Shadow puppets on the tent wall are one of the oldest games there is. Sneak-A-Snack started from a question: is Quest hand tracking good enough for your real hands to cast a shadow someone else can read?' },
            { type: 'heading', text: 'How it plays' },
            {
                type: 'list', items: [
                    'The tent camper gets a list of three snacks and makes hand shadows of them on the tent wall.',
                    'The canteen camper reads the shadows on the glowing tent, picks the matching snacks off the shelves or out of the fridge, and drops them into the numbered pockets of a pillowcase.',
                    'Once a list is up, both microphones shut off. The only way to be heard is the camp megaphone, and every shout risks getting you caught.',
                    'The tent’s clipboard shows what’s in each pocket but never whether it’s right, so the tent camper can sign a correction before the bell is rung.',
                    'After each round the mics come back on and the players swap stations, so everyone is both the signer and the reader. A run is four rounds, with the best teams on a leaderboard.'
                ]
            },
            { type: 'gallery', images: [
                { src: 'images/web/sneak-a-snack-bird.jpg', alt: 'A bird hand shadow on the tent wall with the prompt “Communicate each item to the other player using shadows”' },
                { src: 'images/web/sneak-a-snack-wave.jpg', alt: 'A waving hand shadow on the tent wall, labelled Waving Wafers' },
                { src: 'images/web/sneak-a-snack-canteen.jpg', alt: 'The camp canteen, with shelves of snacks, a fridge, and a counter with a bell' },
                { src: 'images/web/sneak-a-snack-camp.jpg', alt: 'The tent and canteen at night in a snowy pine forest' },
                { src: 'images/web/sneak-a-snack-tent.jpg', alt: 'Inside the tent, with a lamp on a crate and supplies on the floor' }
            ] },
            { type: 'heading', text: 'Learning with your hands' },
            { type: 'text', text: 'New players start in a firelit cave, where a coach teaches movement one gesture at a time. Each step is a hand shape held up to the light: an open hand, the OK sign, a rabbit, feeding a log to the fire, a thumbs up. Finishing sends you on a time-lapse ride from the cave through a Greek temple and a 1650s town to the campfire where the game begins. A passthrough practice mode hangs a paper screen in your real room so you can rehearse shapes anywhere.' },
            { type: 'heading', text: 'How it’s built' },
            {
                type: 'list', items: [
                    'Instead of full shadow maps, every tracked hand joint drives a silhouette rendered small from the light’s point of view and projected onto the tent canvas. It’s cheap on Quest and reads crisply.',
                    'A pose filter holds a lost hand for 0.3 seconds and then fades it, so tracking dropouts read as a natural flicker instead of a glitch.',
                    'Game state goes over a reliable channel, while hands, head, and props stream at about 36 Hz on an unreliable channel and are filtered on arrival.',
                    'A shape gallery tested all 37 snack shadows for readability and tracking, and look-alike shapes are kept out of the same list.',
                    'The camp, canteen, tent, and each era of the time warp were built in Blender and baked for Quest, with a fixed triangle budget for the 37 snacks, foveation, and shader warm-up behind every scene fade.',
                    'The shadow idea was prototyped in WebXR with three.js, then ported to Unity to use Meta’s SDKs fully.'
                ]
            }
        ]
    },
    {
        id: 'electrician-training-lab',
        feature: {
            order: 4,
            art: 'images/gallery/lab.webp',
            title: 'Electrician Training Lab',
            medium: 'Virtual reality · Training',
            intro: 'Practice electrical safety procedures in a virtual lab. Built for Meta Quest 3 in Unreal Engine 5, with desktop and mixed reality support.'
        },
        title: 'ESAMTAC: Electrician Virtual Training Lab',
        category: 'xr',
        org: 'ProtoGen',
        year: '2025–present',
        summary: 'High-fidelity VR simulations of hazard mitigation and electrical safety procedures, running standalone on Meta Quest 3 and extended to desktop and mixed reality from one codebase.',
        cover: { src: 'images/web/esamtac.jpg', alt: 'Energy storage and microgrid training lab, the setting for the VR training simulations' },
        tools: ['Unreal Engine 5', 'OpenXR', 'Meta Quest 3', 'LMS / LRS'],
        specs: [
            ['Engine', 'Unreal Engine 5'],
            ['Runtime', 'OpenXR'],
            ['Targets', 'Meta Quest 3 (standalone), desktop, mixed reality'],
            ['Integrations', 'Custom learning management system, LRS, custom APIs']
        ],
        links: [
            { label: 'Read the launch announcement', href: 'https://www.linkedin.com/posts/protogen-energy_skillsgap-energyworkforce-mixedreality-activity-7368742068308828160-nCLV' }
        ],
        body: [
            { type: 'text', text: 'Trainees practice hazard mitigation and safety procedures in a virtual electrical lab.' },
            { type: 'heading', text: 'What I work on' },
            {
                type: 'list', items: [
                    'Simulation development in Unreal Engine 5 with OpenXR, targeting Meta Quest 3.',
                    'CPU and GPU optimization across desktop and Quest 3 mobile hardware, and extending the shared codebase to support VR and mixed reality.',
                    'An end-to-end learning management system that delivers content and captures trainee performance for instructor review, connected to the VR application through custom APIs and LMS/LRS integration.'
                ]
            }
        ]
    },
    {
        id: 'tabletop-solar-labs',
        title: 'Tabletop Solar Labs',
        category: 'xr',
        cover: { src: 'images/web/tabletop-solar-labs.jpg', alt: 'Tabletop Solar Labs as shown in the Vision Pro demo' },
        summary: 'A cross-platform WebXR learning experiment that puts a solar lab on the tabletop. Place rooftop panels and move the sun to explore how sun path, time of day, and shadows affect solar energy.',
        tools: ['WebXR', 'Real-time lighting'],
        specs: [
            ['Platform', 'WebXR, with desktop support'],
            ['Devices', 'Meta Quest, Apple Vision Pro, Android XR, desktop'],
            ['Learning focus', 'Solar fundamentals, sun path, time of day, shadows'],
            ['Headset modes', 'Passthrough on Quest 3; full VR in the Vision Pro demo']
        ],
        links: [{ label: 'Watch the Vision Pro demo', href: 'https://youtu.be/oUKLLPOXRm4' }],
        body: [
            { type: 'text', text: 'This experiment explores how tabletop learning can make labs and experiments easier to access. A small rooftop model gives users a hands-on way to explore the fundamentals of solar energy in a browser-based experience.' },
            { type: 'heading', text: 'Learn by changing the scene' },
            {
                type: 'list', items: [
                    'Place solar panels on a rooftop model and inspect the layout from different perspectives.',
                    'Move the sun to explore its path and how its position changes over the day.',
                    'Use real-time lighting and shadows to see how the sun and surrounding geometry affect the panels.'
                ]
            },
            { type: 'heading', text: 'One lab across devices' },
            { type: 'text', text: 'The project is built with WebXR and supports Meta Quest, Apple Vision Pro, Android XR, and desktop. On Quest 3, passthrough places the lab in the user’s surroundings. The linked recording shows the Vision Pro version running in full VR.' },
            { type: 'video', youtube: 'oUKLLPOXRm4', title: 'Tabletop Solar Labs rooftop solar experiment on Apple Vision Pro' }
        ]
    },
    {
        id: 'custom-sharp-ui',
        title: 'Custom Sharp UI',
        category: 'xr',
        cover: { src: 'images/web/custom-sharp-ui.jpg', alt: 'Custom Sharp UI comparison from the WebXR demo on Quest 3' },
        summary: 'A custom WebXR rendering approach that puts UI on a separate layer for crisp text, charts, and controls. It brings ideas used in Unity and Unreal to browser-based XR, demonstrated on Meta Quest 3. The video doesn’t do the improvement justice; the difference in clarity is much more noticeable in the headset.',
        tools: ['WebXR', 'Separate-layer UI rendering'],
        specs: [
            ['Platform', 'WebXR'],
            ['Approach', 'UI rendered on a separate layer'],
            ['Demo hardware', 'Meta Quest 3'],
            ['Focus', 'Interface sharpness and readability across viewing distances']
        ],
        links: [{ label: 'Watch the UI comparison', href: 'https://youtu.be/-yOJiWCGVF4' }],
        body: [
            { type: 'text', text: 'I adapted the separate-layer UI rendering approach used in Unity and Unreal for WebXR. Rendering the interface on its own layer makes text, charts, and controls much clearer in the headset.' },
            { type: 'heading', text: 'Readable interfaces in the headset' },
            { type: 'text', text: 'The goal was to make detailed interfaces comfortable to read as users change their viewing distance. The Quest 3 demo compares the base UI with the custom rendering approach using the same energy dashboard, including small labels, charts, and controls.' },
            { type: 'video', youtube: '-yOJiWCGVF4', title: 'Base UI versus Custom Sharp UI in WebXR on Meta Quest 3' }
        ]
    },
    {
        id: 'microgrid-planner',
        feature: {
            order: 1,
            art: 'images/gallery/wind.webp',
            title: 'Microgrid Planner',
            medium: 'WebXR · Energy simulation',
            intro: 'Build a working microgrid on a tabletop map. Mix wind, solar, and batteries, then see how the grid responds to changing weather.'
        },
        title: 'Microgrid Planner',
        category: 'xr',
        cover: { src: 'images/web/microgrid-planner.jpg', alt: 'Microgrid Planner tabletop map and energy simulation from the demo' },
        summary: 'A tabletop WebXR planner for building and simulating microgrids on real maps with buildings, terrain, and elevation. Combine solar, wind, batteries, and generators, then explore generation and demand across time and weather conditions.',
        tools: ['WebXR', '3D maps', 'Terrain / elevation', 'Energy simulation'],
        specs: [
            ['Platform', 'WebXR'],
            ['Map', 'Real locations, buildings, terrain, and elevation'],
            ['Energy assets', 'Solar, wind, batteries, generators'],
            ['Connections', 'Automatic wiring and power lines'],
            ['Simulation', 'Power generation, power draw, time of day, time of year, weather']
        ],
        links: [{ label: 'Watch the planner demo', href: 'https://youtu.be/c0HH90NfCmI' }],
        body: [
            { type: 'text', text: 'Microgrid Planner brings site planning and energy simulation into one 3D tabletop experience. Users can search for a real location, inspect its buildings and terrain, and build a potential microgrid directly on the map.' },
            { type: 'heading', text: 'Build around a real site' },
            {
                type: 'list', items: [
                    'Search locations and explore real maps with buildings, elevation, and terrain.',
                    'Combine wind, solar, batteries, and generators into a system suited to the site.',
                    'Integrate the microgrid with real-world buildings on the map.',
                    'Use automatic connections to create the wiring and power lines between components.'
                ]
            },
            { type: 'heading', text: 'Explore how the system behaves' },
            { type: 'text', text: 'The planner simulates power generation and power draw and presents the resulting energy statistics. Users can change the time of day, time of year, and weather to explore how the same design performs under different conditions. The demo also shows energy charts and outage testing alongside the map.' },
            { type: 'video', youtube: 'c0HH90NfCmI', title: 'Microgrid Planner tabletop WebXR design and energy simulation demo' }
        ]
    },
    {
        id: 'unity-vision-pro-pipeline',
        title: 'Unity Vision Pro Pipeline',
        category: 'xr',
        cover: { src: 'images/web/unity-vision-pro-pipeline.jpg', alt: 'White blueprint concept sketch of a spatial scene connected to a headset', caption: 'Concept illustration' },
        summary: 'A custom bridge that brings existing Unity projects, including Quest apps, to Apple Vision Pro as native visionOS apps. It connects Unity projects to a visionOS and Xcode build workflow without relying on PolySpatial.',
        tools: ['Unity', 'visionOS', 'Xcode', 'Custom bridge'],
        specs: [
            ['Source', 'Existing Unity projects, including projects built for Quest'],
            ['Output', 'Native visionOS app for Apple Vision Pro'],
            ['Build workflow', 'Custom Unity bridge, visionOS, Xcode'],
            ['Purpose', 'An alternative to the PolySpatial workflow'],
            ['Validation', 'Existing Unity XR scenes in the visionOS simulator'],
            ['Demo', 'Coming soon']
        ],
        body: [
            { type: 'text', text: 'I built a custom bridge and pipeline to bring existing Unity projects to Vision Pro as native visionOS apps. The workflow is designed to take projects originally built for another platform, such as Quest, and make them work with visionOS and Xcode.' },
            { type: 'heading', text: 'Why I built it' },
            { type: 'text', text: 'The motivation was to make Unity development for Vision Pro more accessible by providing an alternative to the PolySpatial workflow and its Unity Pro license requirement. Reusing an existing Unity project gives developers a starting point for bringing their work to another headset.' },
            { type: 'heading', text: 'From Unity to a native app' },
            { type: 'text', text: 'The custom bridge connects the Unity project to a visionOS build workflow in Xcode. The result is a native app for Apple Vision Pro.' },
            { type: 'heading', text: 'Keep the existing XR experience' },
            { type: 'text', text: 'The work covers common Unity scene content, including materials, animated objects, particles, text, and interactive panels. It also adapts headset input for hands, gaze and pinch, and supported controllers, with the aim of reusing the project’s existing interactions.' },
            { type: 'text', text: 'The pipeline is being validated with the Unity VR template and MattsEye tabletop scenes in the visionOS simulator. That work checks how an existing experience carries across, including its interface and interactions.' },
            { type: 'text', text: 'Demo video coming soon.' }
        ]
    },
    {
        id: 'openflight-mr',
        title: 'OpenFlight MR Simulator Extension',
        category: 'xr',
        org: 'Extension of my open-source OpenFlight launch monitor',
        year: '2026',
        cover: { src: 'images/web/openflight-mr.jpg', alt: 'OpenFlight mixed reality golf simulator view from the Quest 3 demo' },
        summary: 'A WebXR mixed reality extension for my open-source OpenFlight launch monitor. The headset shows your real ball until you hit it, then follows the shot down a virtual range with launch monitor numbers in view. Built on Meta Quest 3, and it should work on other WebXR headsets.',
        tools: ['WebXR', 'OpenFlight', 'Meta Quest 3', 'Passthrough mixed reality'],
        specs: [
            ['Platform', 'WebXR, demonstrated on Meta Quest 3'],
            ['Base project', 'OpenFlight, an open-source launch monitor and simulator'],
            ['Connection', 'OpenFlight sends shot data to the headset'],
            ['Mixed reality', 'Passthrough on the ground and behind the player, virtual view down range'],
            ['Display', 'Launch monitor stats shown in the headset']
        ],
        links: [{ label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=vGj60p2h4wQ' }],
        body: [
            { type: 'text', text: 'OpenFlight is the open-source launch monitor and simulator I built. This extension connects it to a Meta Quest 3 and adds a mixed reality view of your shot, which makes hitting into a net much more engaging.' },
            { type: 'heading', text: 'Real ball, virtual range' },
            { type: 'text', text: 'Passthrough shows the real world on the ground and behind you, so you can see the actual golf ball until you hit it. Down range, the view becomes virtual, and you watch the ball flight play out in front of you.' },
            { type: 'heading', text: 'Numbers in the headset' },
            { type: 'text', text: 'The launch monitor stats appear in the headset view, so you don’t need to look away at a screen after each shot.' },
            { type: 'heading', text: 'How it connects' },
            { type: 'text', text: 'I extended OpenFlight to send shot data to the Quest 3. The experience is built with WebXR, so it can also work on other WebXR-capable headsets.' },
            { type: 'video', youtube: 'vGj60p2h4wQ', title: 'OpenFlight and OpenGolfSim in VR' }
        ]
    },
    {
        id: 'warehouse-h',
        title: 'Buffalo Trace / Warehouse H',
        category: 'xr',
        org: 'Independent concept prototype',
        cover: { src: 'images/web/warehouse-h.jpg', alt: 'White blueprint concept sketch of a barrel warehouse and an unlabeled whiskey bottle', caption: 'Concept illustration' },
        summary: 'An independent Vision Pro tour concept that combines an interactive 3D bottle collection with a guided journey through whiskey production and warehouse aging. Tabletop and room-scale views turn the collection and process into a spatial experience.',
        tools: ['Swift', 'SwiftUI', 'RealityKit', 'visionOS'],
        specs: [
            ['Platform', 'Native visionOS app for Apple Vision Pro'],
            ['Experience', '3D collection, guided production tour, warehouse exploration'],
            ['Presentation', 'Tabletop and room-scale spatial views'],
            ['Status', 'Independent concept prototype']
        ],
        links: [{ label: 'Watch the demo', href: 'https://youtu.be/UgfZoLUZxi4' }],
        body: [
            { type: 'text', text: 'Warehouse H is an independent spatial tour concept built around Buffalo Trace’s collection and production story. It explores how a headset can make a brand experience more tangible through objects users can inspect and spaces they can move through.' },
            { type: 'heading', text: 'Explore the collection and the process' },
            {
                type: 'list', items: [
                    'Browse a 3D bottle collection and inspect the shape and presentation of individual expressions.',
                    'Follow a guided journey through production and warehouse aging.',
                    'Explore a room-scale warehouse setting alongside tabletop views of the collection and process.',
                    'Use spatial views to illustrate warehouse structure and how a barrel’s position relates to its aging environment.'
                ]
            },
            { type: 'text', text: 'The project is a native visionOS prototype using SwiftUI and RealityKit, with a focus on spatial storytelling and object-based exploration.' },
            { type: 'video', youtube: 'UgfZoLUZxi4', title: 'Buffalo Trace / Warehouse H Vision Pro tour concept demo' }
        ]
    },
    {
        id: 'palm-planner',
        title: 'Palm Planner',
        category: 'xr',
        cover: { src: 'images/web/palm-planner.jpg', alt: 'White blueprint concept sketch of task cards floating over an open palm', caption: 'Concept illustration' },
        summary: 'A WebXR productivity experiment that puts today’s tasks on your palm. Capture notes, flick tasks away to finish them, and move cards to another day with a gesture, with headset and desktop interaction modes.',
        tools: ['WebXR', 'three.js', 'Web Speech API'],
        specs: [
            ['Platform', 'WebXR with a desktop browser experience'],
            ['Interface', 'Palm-anchored tasks, day strip, spatial detail panels'],
            ['Input', 'Hands, controllers, mouse, and voice where supported'],
            ['Daily workflow', 'Task capture, completion, rescheduling, morning brief, evening close-out']
        ],
        body: [
            { type: 'text', text: 'Palm Planner explores a to-do list that is available with a small gesture instead of a full screen. On supported hand-tracking headsets, turning the palm up brings today’s tasks into view; longer details open in a separate spatial panel.' },
            { type: 'heading', text: 'Plan with gestures' },
            {
                type: 'list', items: [
                    'Capture spoken or typed notes and review the tasks before saving them.',
                    'Flick a task away to complete it, or use its completion control.',
                    'Drag a task to the day strip to reschedule it, with a wrist-based layout in hand-tracking mode.',
                    'Start the day with a brief and finish with an evening close-out.',
                    'Review task details and undo recent changes.'
                ]
            },
            { type: 'heading', text: 'Adapt to the available input' },
            { type: 'text', text: 'The WebXR prototype includes hand, controller, and desktop controls, with a pinned spatial list for runtimes that use gaze and pinch. Voice capture and spoken output depend on browser support; typed input and captions provide alternatives. Tasks are saved locally in the browser.' }
        ]
    },
    {
        id: 'spatial-kanban',
        title: 'Spatial Kanban',
        category: 'xr',
        cover: { src: 'images/web/spatial-kanban.jpg', alt: 'White blueprint concept sketch of a floating task board above a desk', caption: 'Concept illustration' },
        summary: 'A spatial kanban board for walls, desks, or open space, with cards you can pick up and move between columns. A project-board view and a sticky-note whiteboard share the same tasks, with desktop 3D and accessible 2D modes.',
        tools: ['WebXR', 'React', 'three.js', 'TypeScript'],
        specs: [
            ['Experiences', 'WebXR, desktop 3D, accessible 2D board'],
            ['Placement', 'Wall, desk, or floating board'],
            ['Views', 'Project board and sticky-note whiteboard'],
            ['Data', 'Local browser saving, undo/redo, import/export'],
            ['Validation', 'Desktop browsers and XR emulation']
        ],
        body: [
            { type: 'text', text: 'Spatial Kanban turns a task board into an object in the room. Users can place it on a wall, angle it over a desk, or leave it floating, then move cards with hands, controllers, or a mouse.' },
            { type: 'heading', text: 'Make task management tactile' },
            {
                type: 'list', items: [
                    'Pick up cards and move them between columns, or pull a blank card from the pad to create a task.',
                    'Pull cards off the board, park them nearby, and return them to a column.',
                    'Archive a card by dropping it in the bin or throwing it downward.',
                    'Switch between a clean project-board layout and a whiteboard with paper-like sticky notes.',
                    'Move and resize the board, with remembered placement on compatible XR runtimes.'
                ]
            },
            { type: 'heading', text: 'Keep the board usable across devices' },
            { type: 'text', text: 'The same tasks are available in a desktop 3D view and a 2D board with keyboard and screen-reader support. Board data is saved locally, with undo/redo and import/export. The current build has been checked in desktop browsers and XR emulation; physical-headset validation is still in progress.' }
        ]
    },
    {
        id: 'page-studio-xr',
        archiveAward: {
            category: 'Best Agentic Interaction',
            event: '2026 Meta VR Start Developer Competition'
        },
        feature: {
            order: 3,
            art: 'images/gallery/studio.webp',
            title: 'Page Studio',
            medium: 'Mixed reality · Design tools',
            intro: 'Build a website on your desk and preview it on life-size screens around the room. Winner of Best Agentic Interaction at Meta VR Start 2026.'
        },
        title: 'Page Studio',
        category: 'xr',
        org: 'Meta VR Start Developer Competition 2026 (Winner, Best Agentic Interaction)',
        year: '2026',
        cover: { src: 'images/web/page-studio-winner.jpg', alt: 'Page Studio winner card: Best Agentic Interaction, Meta VR Start Developer Competition 2026' },
        summary: 'Winner of Best Agentic Interaction at the Meta VR Start Developer Competition 2026. A hands-first website studio for Meta Quest that uses your room instead of a screen. Build a site on your real desk, see it live on real-size phones, tablets, and monitors at once, and publish it to your phone with a QR code.',
        tools: ['Unity 6', 'Meta XR SDK', 'Interaction SDK', 'Depth API', 'Spatial anchors', 'Whisper', 'WebXR'],
        specs: [
            ['Award', 'Best Agentic Interaction, Meta VR Start Developer Competition 2026'],
            ['Platform', 'Meta Quest, Unity 6 (URP) with Meta XR SDK'],
            ['Input', 'Hands only, plus on-device voice'],
            ['Mixed reality', 'Passthrough, desk and wall detection, depth occlusion, spatial anchors, colocation'],
            ['Previews', '21 devices at real physical size, up to three at once, updating live'],
            ['Output', 'Publish with a QR code, or export clean HTML and CSS'],
            ['Prototype', 'Built first in WebXR, then converted to Unity']
        ],
        links: [
            { label: 'Watch the demo', href: 'https://youtu.be/Z9LJQmyo1YY' },
            { label: 'Get it on Meta Quest', href: 'https://www.meta.com/s/4weU975eN' },
            { label: 'Read the Devpost write-up', href: 'https://devpost.com/software/page-studio' },
            { label: 'Meet the winners (Meta blog)', href: 'https://developers.meta.com/vr/blog/meet-the-winners-meta-vr-start-developer-competition-2026/' }
        ],
        body: [
            { type: 'image', src: 'images/web/page-studio-winner.jpg', alt: 'Page Studio winner card: Best Agentic Interaction, Meta VR Start Developer Competition 2026', caption: 'Page Studio won Best Agentic Interaction at the Meta VR Start Developer Competition 2026.' },
            { type: 'video', youtube: 'Z9LJQmyo1YY', title: 'Page Studio demo on Meta Quest' },
            { type: 'text', text: 'Sites are opened on phones, foldables, tablets, laptops, wall-size monitors, and more and more inside headsets, but they are still built in one flat window. Page Studio uses what a headset can do that a laptop can’t: show the whole site, on every screen size, all at once and at real size. It’s aimed at small business owners who know what they want to say but not how CSS works, and at freelancers who want clean code to hand over.' },
            { type: 'heading', text: 'Build on your real desk' },
            {
                type: 'list', items: [
                    'The studio finds your desk with live depth sensing and lays itself out within arm’s reach. The working page leans on the desk like a large tablet: scroll with a finger, tap to select, and lift a block out to move it.',
                    'Grab a section template off the shelf and drop it on the page, or toss it into the nearest valid slot. Drops only land where they’re valid, so the layout never breaks.',
                    'Pull a thread from a button to a page in the floating site map to link them.',
                    'Turn your off hand palm up to open the brand palette, then dip a finger in a colour and touch a block to paint it, with a contrast check on every touch.',
                    'An exploded view pulls the page apart into sections, rows, columns, and blocks, so layout nesting becomes something you can see and grab.'
                ]
            },
            { type: 'heading', text: 'Every screen, at real size' },
            { type: 'text', text: 'Set phones, tablets, laptops, and monitors down on your desk or floor, choosing from 21 devices. Each shows the site at that device’s real viewport and physical size, inside its browser chrome, and updates live as you edit. Tap links, scroll, turn a phone sideways, or unfold a foldable. A cramped button on mobile is obvious at a glance, and each device keeps its own spatial anchor.' },
            { type: 'gallery', images: [
                { src: 'images/web/page-studio-start.jpg', alt: 'Page Studio start menu in the headset with a hand pinching the Start button' },
                { src: 'images/web/page-studio-drag.jpg', alt: 'A hand carrying a video section onto the page, with the drop slot outlined' },
                { src: 'images/web/page-studio-layout.jpg', alt: 'The full studio layout: pages and layers, the working page, brand settings, and section library around the user' }
            ] },
            { type: 'heading', text: 'Voice, review, and publishing' },
            {
                type: 'list', items: [
                    'On-device speech-to-text: “Build me a site for my coffee cart” makes a multi-page draft, and “give me three other headers” floats up variants to choose from.',
                    'Ask “is it ready?” and the reviewer pins flags to blocks with problems such as contrast, missing alt text, heading order, broken links, phone overflow, and tap-target size. Pinch a flag to apply its fix.',
                    'Say “publish” and a QR code appears. Scan it with your real phone through passthrough to see the site live in your hand, or export a zip of clean HTML and CSS.',
                    'AI speeds things up but isn’t required: templates, restyling, every reviewer check, voice commands, export, and publishing all work with no model connected.'
                ]
            },
            { type: 'heading', text: 'From WebXR prototype to Unity' },
            { type: 'text', text: 'I prototyped Page Studio in WebXR to iterate quickly on the design, then converted it to Unity for a better end-user experience on Quest. The Unity build uses the Meta XR SDK for hand interactions, Depth API occlusion so real hands and objects pass in front of panels, persistent spatial anchors, colocation for a second headset, and compositor layers so web text stays sharp. Shared test data keeps the Unity core identical to the WebXR one, and a drift test checks that the in-headset preview matches the exported site in a browser at desktop, tablet, and phone widths.' }
        ]
    },
    {
        id: 'impact-of-ai',
        title: 'Impact of AI in VR',
        category: 'xr',
        org: 'The Global Lab at WPI',
        year: '2024–25',
        coverText: ['Unity', 'OpenXR', 'Meta Quest 3'],
        summary: 'An interactive VR data visualization that turns research on the environmental cost of AI (water, electricity, emissions) into a 3D experience for non-technical audiences.',
        tools: ['Unity', 'OpenXR', 'Meta Quest 3', 'Blender', 'ZBrush'],
        specs: [
            ['Engine', 'Unity'],
            ['Runtime', 'OpenXR'],
            ['Hardware', 'Meta Quest 3, standalone'],
            ['Data', 'Sourced from research papers and reports with lab partners']
        ],
        links: [
            { label: 'Read the process write-up', href: 'workprocess.html' }
        ],
        body: [
            { type: 'text', text: 'The goal was to help people understand how AI systems work and what they consume.' },
            { type: 'heading', text: 'Approach' },
            {
                type: 'list', items: [
                    'Scoped the experience with WPI stakeholders around three themes: environmental visualization, how AI works, and user engagement.',
                    'Chose Meta Quest 3 for standalone deployment and Unity with OpenXR for fast iteration and cross-platform support.',
                    'Built with prefabs and reusable scripts so new data scenes could be added without new systems, and profiled to keep frame times stable on the headset.',
                    'Ran iterative playtests with internal and external users and demoed regularly to supervisors.'
                ]
            },
            { type: 'text', text: 'Alongside the project I researched current VR and MR hardware and SDKs to guide the lab’s development decisions, and curated XR resources for students and faculty.' }
        ]
    },
    {
        id: 'vr-framework-webxr-pipeline',
        title: 'VR framework and WebXR packaging pipeline',
        category: 'xr',
        year: '2025–26',
        coverText: ['WebXR', 'Meta Quest 3', 'Max refresh rate'],
        summary: 'Development pipelines and framework extensions for VR and learning content, including a WebXR packaging step that runs at the highest refresh rate Meta Quest 3 supports.',
        tools: ['WebXR', 'Claude Code', 'Codex', 'Meta Quest 3'],
        specs: [
            ['Platform', 'WebXR in the Meta Quest browser'],
            ['Focus', 'CPU/GPU performance, refresh rate, repeatable builds'],
            ['Tooling', 'Claude Code, Codex, custom framework extensions']
        ],
        body: [
            {
                type: 'list', items: [
                    'Built VR and learning-content development pipelines with Claude Code and Codex, plus custom extensions to the framework underneath them.',
                    'Built a WebXR packaging pipeline that improves CPU and GPU performance and enables the maximum supported refresh rate on Meta Quest 3.'
                ]
            }
        ]
    },

    // ───────────────────────────── AR
    {
        id: 'spi-glass',
        title: 'SPI-Glass',
        category: 'ar',
        summary: 'A multiplayer AR game that combines spatial computing with interactive storytelling.',
        cover: { src: 'images/web/spiglass.jpg', fit: 'contain', alt: 'SPI-Glass logo: a magnifying glass over a ghost and compass' },
        tools: ['Unity', 'Niantic Lightship ARDK'],
        specs: [
            ['Engine', 'Unity'],
            ['AR platform', 'Niantic Lightship ARDK'],
            ['Networking', 'Real-time multiplayer']
        ],
        body: [
            { type: 'text', text: 'I engineered the multiplayer AR storytelling and gameplay systems, the UI, and the real-time networked interactions between players.' },
            { type: 'video', youtube: '92WVTq7zrRo', title: 'SPI-Glass gameplay' },
            { type: 'video', youtube: 'arjJOnzfRAQ', title: 'SPI-Glass gameplay, part 2' },
            { type: 'video', youtube: 'ozFHFssEuPA', title: 'SPI-Glass gameplay, part 3' }
        ]
    },
    {
        id: 'blair-ar-tour',
        title: 'Blair AR Tour',
        category: 'ar',
        org: 'Blair Academy',
        summary: 'A mobile AR campus tour that places 3D, floor-by-floor models of Blair Academy’s newest building on any table.',
        cover: { src: 'images/web/blair.jpg', fit: 'contain', alt: 'AR model of a building floor plan on a wooden table, with floor selection buttons' },
        tools: ['Unity', 'Vuforia SDK', 'Android', 'iOS'],
        specs: [
            ['Engine', 'Unity'],
            ['Tracking', 'Vuforia image and marker tracking'],
            ['Platforms', 'Android, iOS']
        ],
        body: [
            { type: 'video', youtube: '90IBRlpX-ec', title: 'Blair AR Tour walkthrough' }
        ]
    },
    {
        id: 'conserve-africa',
        title: 'Conserve AfRica',
        category: 'ar',
        summary: 'A mobile AR scavenger hunt that promotes conservation awareness through interactive 3D content.',
        cover: { src: 'images/web/conserve-africa.jpg', fit: 'contain', alt: 'Conserve AfRica AR scavenger hunt on a phone' },
        tools: ['Unity', 'Vuforia SDK', 'Android', 'iOS'],
        links: [{ label: 'Open the project site', href: 'https://conserveafrica.matthewneuffer.com/' }],
        body: [
            { type: 'embed', url: 'https://conserveafrica.matthewneuffer.com/', height: 640, title: 'Conserve AfRica project site' }
        ]
    },
    {
        id: 'okta-mailer',
        title: 'Okta mailer AR demo',
        category: 'ar',
        summary: 'A proof-of-concept AR experience that brings printed mailers for C-suite clients to life on a phone.',
        cover: { src: 'images/web/okta.jpg', fit: 'contain', alt: 'AR content appearing over a printed mailer' },
        tools: ['AR', 'Mobile'],
        body: [
            { type: 'image', src: 'images/web/okta.jpg', alt: 'AR content appearing over a printed mailer' }
        ]
    },
    {
        id: 'art-tours',
        title: 'ARt Tours',
        category: 'ar',
        org: 'Human-computer interaction course, WPI',
        summary: 'An AR museum tour that adds context around sculptures to enhance the visit.',
        cover: { src: 'images/web/arttour.jpg', fit: 'contain', alt: 'AR overlay beside a sculpture' },
        tools: ['AR', 'HCI'],
        body: [
            { type: 'video', youtube: 'PE4BJ_MdSOM', title: 'ARt Tours demo' }
        ]
    },
    {
        id: 'ar-pool',
        title: 'AR Pool',
        category: 'ar',
        org: 'Tangible and embodied interaction course, WPI',
        summary: 'A tabletop AR pool game built to test the limits of Reality Composer.',
        cover: { src: 'images/web/arpool.jpg', fit: 'contain', alt: 'Virtual pool table placed on a real surface' },
        tools: ['Reality Composer', 'ARKit', 'iOS'],
        body: [
            { type: 'video', youtube: 'oV3e9NF-3Wc', title: 'AR Pool demo' }
        ]
    },

    // ───────────────────────────── Web & real-time 3D
    {
        id: 'ring-visualizer',
        title: '3D ring visualizer',
        category: 'web',
        org: 'Robert Corio Designs',
        year: '2023–24',
        summary: 'Real-time, in-browser 3D previews of custom rings with accurate metals and gemstones, plus a holographic display prototype.',
        cover: { src: 'images/web/ringvis.jpg', fit: 'contain', alt: 'Gold ring with a round diamond rendered in real time' },
        tools: ['WebGI', 'three.js', 'Looking Glass'],
        body: [
            { type: 'text', text: 'Clients could review their custom designs in real-time 3D before production, which increased engagement and sales. I also researched and prototyped a hardware-software integration to show the same 3D jewelry assets on Looking Glass holographic displays in store.' },
            { type: 'image', src: 'images/web/ringvis.jpg', alt: 'Gold ring with a round diamond rendered in real time' }
        ]
    },
    {
        id: 'robert-corio',
        title: 'Robert Corio Designs',
        category: 'web',
        org: 'Robert Corio Designs',
        year: '2023–24',
        summary: 'Brand website, online jewelry configurator, and a searchable render database that cut render turnaround time by 75%.',
        cover: { src: 'images/web/robertcorio.jpg', alt: 'Robert Corio Designs website' },
        tools: ['WebGI', 'Web development', 'UI/UX'],
        links: [{ label: 'Open robertcorio.com', href: 'https://robertcorio.com' }],
        body: [
            {
                type: 'list', items: [
                    'Designed and built an online jewelry configurator and three custom brand websites.',
                    'Built an interactive render database with user-facing search so clients find their renders with a private code, reducing render turnaround time by 75%.'
                ]
            },
            { type: 'embed', url: 'https://robertcorio.com', height: 640, title: 'robertcorio.com' }
        ]
    },
    {
        id: 'hegeman',
        title: 'Hegeman & Co',
        category: 'web',
        org: 'Robert Corio Designs',
        summary: 'Custom jewelry website with an interactive product configurator and visualization tools.',
        cover: { src: 'images/web/hegeman.jpg', alt: 'Hegeman & Co website' },
        tools: ['Web development', 'Configurator'],
        links: [{ label: 'Open hegemanandco.com', href: 'https://hegemanandco.com' }],
        body: [
            { type: 'embed', url: 'https://hegemanandco.com', height: 640, title: 'hegemanandco.com' }
        ]
    },
    {
        id: 'elizabeth-sass',
        title: 'Elizabeth Sass',
        category: 'web',
        summary: 'Portfolio website for an artist’s works and collections.',
        cover: { src: 'images/web/elizabeth-sass.jpg', alt: 'Elizabeth Sass website' },
        tools: ['Web development'],
        links: [{ label: 'Open elizabeth-sass.com', href: 'https://elizabeth-sass.com' }],
        body: [
            { type: 'embed', url: 'https://elizabeth-sass.com', height: 640, title: 'elizabeth-sass.com' }
        ]
    },
    {
        id: 'njsow',
        title: 'New Jersey School of Woodwork',
        category: 'web',
        summary: 'Website with course listings and registration for a woodworking school. I also designed its logo.',
        cover: { src: 'images/web/njsow.jpg', alt: 'New Jersey School of Woodwork website' },
        tools: ['Web development', 'Branding'],
        links: [{ label: 'Open njsow.com', href: 'https://njsow.com' }],
        body: [
            { type: 'embed', url: 'https://njsow.com', height: 640, title: 'njsow.com' }
        ]
    },
    {
        id: 'video-game-database',
        title: 'Video game database',
        category: 'web',
        summary: 'A full-stack catalog with search and filtering, built on the MERN stack.',
        cover: { src: 'images/web/videogame.jpg', alt: 'Video game database interface' },
        tools: ['MongoDB', 'Express', 'React', 'Node.js'],
        body: [
            { type: 'image', src: 'images/web/videogame.jpg', alt: 'Video game database interface' }
        ]
    },

    // ───────────────────────────── Games & interaction
    {
        id: 'project-windward',
        title: 'Project Windward',
        category: 'play',
        org: 'IMGD 4000, WPI',
        summary: 'A team-built puzzle game in Unreal Engine 5 with a dynamic ocean and sailing physics.',
        tools: ['Unreal Engine 5'],
        body: [
            { type: 'text', text: 'Group project for WPI’s IMGD 4000 course, where I deepened my Unreal Engine experience on ocean simulation, sailing physics, and puzzle design.' }
        ]
    },
    {
        id: 'dragonfly',
        title: 'Dragonfly game engine',
        category: 'play',
        org: 'IMGD 3000, WPI',
        summary: 'An ASCII-based game engine, rebuilt as part of WPI\u2019s IMGD 3000 course.',
        tools: ['Engine architecture']
    },
    {
        id: 'projection-mapping',
        title: 'Projection mapping',
        category: 'play',
        summary: 'Music-reactive visuals projection-mapped onto a miniature festival stage.',
        cover: { src: 'images/web/projection.jpg', alt: 'Projection-mapped visuals on a stage model' },
        tools: ['TouchDesigner'],
        body: [
            { type: 'text', text: 'Built in TouchDesigner, the visuals respond to the music and are mapped onto the stage’s architecture for live events.' },
            { type: 'video', youtube: 'kuryAqfH-s0', title: 'Projection mapping demo' }
        ]
    },
    {
        id: 'gyro-maze',
        title: 'Phone-controlled gyroscope maze',
        category: 'play',
        summary: 'Tilt a smartphone to roll a ball through a maze in Unity, with the phone’s gyroscope streamed over OSC.',
        cover: { src: 'images/web/gyromaze.jpg', alt: 'Maze game controlled by a phone' },
        tools: ['Unity', 'OSC'],
        body: [
            { type: 'video', youtube: '8XnhE59fsVk', title: 'Gyroscope maze demo' }
        ]
    },
    {
        id: 'quick-draw',
        title: 'Quick Draw',
        category: 'play',
        summary: 'A reaction-time game on Adafruit hardware with timed challenges and immediate feedback.',
        cover: { src: 'images/web/quickdraw.jpg', alt: 'Quick Draw game on Adafruit hardware' },
        tools: ['Adafruit', 'Physical computing'],
        body: [
            { type: 'video', youtube: 'q3G6jeuXKp8', title: 'Quick Draw demo' }
        ]
    },
    {
        id: 'accelerometer-racing',
        title: 'Accelerometer racing',
        category: 'play',
        summary: 'A racing game steered by tilting an accelerometer, tuned for responsive, physics-based control.',
        cover: { src: 'images/web/racing.jpg', alt: 'Racing game controlled by an accelerometer' },
        tools: ['Adafruit', 'Physical computing'],
        body: [
            { type: 'video', youtube: 'S1Hzf92q88M', title: 'Accelerometer racing demo' }
        ]
    },
    {
        id: 'alternate-reality-game',
        title: 'Alternate reality game',
        category: 'play',
        org: 'IMGD 2000, WPI',
        summary: 'Helped create and run an ARG, serving as lead community manager.',
        tools: ['Narrative design', 'Community']
    },

    // ───────────────────────────── 3D renders & graphic design
    {
        id: 'winter-wonderland',
        title: 'Winter Wonderland',
        category: 'design',
        org: 'WPI',
        year: '2024',
        summary: 'A motion-tracked 3D render of a proposed campus event on the WPI Quad, then planning and delivery of the real event on a $30,000 budget.',
        cover: { src: 'images/web/thumb-winter-6.jpg', alt: '3D render of winter event structures on a campus quad' },
        tools: ['3D modeling', 'Motion tracking', 'Event planning'],
        body: [
            { type: 'text', text: 'I composited a 3D version of the proposed event into motion-tracked footage of the Quad, then planned and organized the real event and coordinated its external vendors.' },
            { type: 'gallery', images: ['images/web/winter-6.jpg', 'images/web/winter-1.jpg', 'images/web/winter-2.jpg', 'images/web/winter-3.jpg', 'images/web/winter-4.jpg', 'images/web/winter-5.jpg'] }
        ]
    },
    {
        id: 'room-renders',
        title: 'Bedroom model and renders',
        category: 'design',
        summary: 'A photorealistic 3D model of my room.',
        cover: { src: 'images/web/thumb-room-1.jpg', alt: 'Photorealistic render of a bedroom' },
        tools: ['3D modeling', 'Rendering'],
        body: [
            { type: 'gallery', images: ['images/web/room-1.jpg', 'images/web/room-2.jpg', 'images/web/room-3.jpg', 'images/web/room-4.jpg', 'images/web/room-5.jpg', 'images/web/room-6.jpg'] }
        ]
    },
    {
        id: 'basement-renders',
        title: 'Basement model and renders',
        category: 'design',
        summary: 'Photorealistic architectural visualization of a basement.',
        cover: { src: 'images/web/thumb-basement-2.jpg', alt: 'Photorealistic render of a basement' },
        tools: ['3D modeling', 'Rendering'],
        body: [
            { type: 'gallery', images: ['images/web/basement-2.jpg', 'images/web/basement-1.jpg', 'images/web/basement-3.jpg'] }
        ]
    },
    {
        id: 'odeum-oktoberfest',
        title: 'Oktoberfest in the WPI Odeum',
        category: 'design',
        org: 'WPI',
        summary: 'A 3D model and render of WPI’s Odeum set up for Oktoberfest.',
        cover: { src: 'images/web/thumb-odeum-1.jpg', alt: 'Render of the WPI Odeum decorated for Oktoberfest' },
        tools: ['3D modeling', 'Rendering'],
        body: [
            { type: 'gallery', images: ['images/web/odeum-1.jpg', 'images/web/odeum-2.jpg'] }
        ]
    },
    {
        id: 'oogway',
        title: 'Master Oogway character model',
        category: 'design',
        summary: 'A character modeling study.',
        cover: { src: 'images/web/thumb-oogway-5.jpg', alt: 'Sculpted 3D model of Master Oogway' },
        tools: ['3D modeling'],
        body: [
            { type: 'gallery', images: ['images/web/oogway-2.jpg', 'images/web/oogway-1.jpg', 'images/web/oogway-3.jpg', 'images/web/oogway-4.jpg', 'images/web/oogway-5.jpg'] }
        ]
    },
    {
        id: 'brand-design',
        title: 'Brand design',
        category: 'design',
        summary: 'A corporate identity and branding project.',
        cover: { src: 'images/web/thumb-branding.jpg', alt: 'Brand identity presentation' },
        tools: ['Adobe Creative Suite'],
        body: [{ type: 'image', src: 'images/web/branding.jpg', alt: 'Brand identity presentation' }]
    },
    {
        id: 'book-cover',
        title: 'Book cover',
        category: 'design',
        summary: 'Editorial design and typography for a book jacket.',
        cover: { src: 'images/web/thumb-bookcover.jpg', alt: 'Book cover design' },
        tools: ['Adobe Creative Suite'],
        body: [{ type: 'image', src: 'images/web/bookcover.jpg', alt: 'Book cover design' }]
    },
    {
        id: 'njsow-logo',
        title: 'NJSOW logo',
        category: 'design',
        summary: 'Logo for the New Jersey School of Woodwork, shown burned into wood.',
        cover: { src: 'images/web/thumb-njsow-logo.jpg', alt: 'New Jersey School of Woodwork logo burned into wood' },
        tools: ['Adobe Creative Suite'],
        body: [{ type: 'image', src: 'images/web/njsow-logo.jpg', alt: 'New Jersey School of Woodwork logo burned into wood' }]
    }
];

// Recent work without a page yet. Shown as a short list under the project index.
const ASK_ABOUT = [
    'MR golf simulator'
];
