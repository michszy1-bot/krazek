// Mapowanie ćwiczeń Formy na 3D animacje wideo (MP4 + miniatura WebP) z bazy MoveKit.
// Domyślnie używa publicznych podglądów testowych (previews.movekit.com).
// Przed publikacją w App Store podmień MOVEKIT_BASE na własny katalog lub CDN z kupioną paczką bez znaku wodnego
// (np. "./media/movekit/" i MOVEKIT_POSTER_FILE = "poster.png").

export const MOVEKIT_BASE = "https://previews.movekit.com/exercises/";
export const MOVEKIT_VIDEO_FILE = "video.mp4";
export const MOVEKIT_POSTER_FILE = "poster-thumb.webp";

export const MOVEKIT_CLIPS = {
  "bench-press": "barbell-bench-press", // Barbell Bench Press
  "incline-bench": "barbell-incline-bench-press", // Barbell Incline Bench Press
  "decline-bench": "decline-barbell-bench-press", // Decline Barbell Bench Press
  "db-bench": "dumbbell-bench-press", // Dumbbell Bench Press
  "db-incline": "dumbbell-incline-bench-press", // Dumbbell Incline Bench Press
  "db-fly": "dumbbell-chest-fly", // Dumbbell Chest Fly
  "machine-press": "machine-chest-press", // Machine Chest Press
  "pec-deck": "machine-pec-fly", // Machine Pec Fly
  "cable-fly": "cable-pec-fly", // Cable Pec Fly
  "smith-bench": "smith-machine-bench-press", // Smith Machine Bench Press
  "smith-incline": "smith-machine-incline-bench-press", // Smith Machine Incline Bench Press
  "db-pullover": "dumbbell-pullover", // Dumbbell Pullover
  "cable-incline-fly": "cable-bench-chest-fly", // Cable Bench Chest Fly
  "cable-low-fly": "cable-high-to-low-fly", // Cable High-to-Low Fly
  "cable-chest-press": "cable-bench-press", // Cable Bench Press
  "db-decline": "dumbbell-decline-bench-press", // Dumbbell Decline Bench Press
  "db-incline-fly": "dumbbell-incline-chest-fly", // Dumbbell Incline Chest Fly
  "db-hammer-press": "neutral-grip-dumbbell-bench-press", // Neutral-Grip Dumbbell Bench Press
  "db-one-arm-bench": "single-arm-dumbbell-bench-press", // One Arm Dumbbell Bench Press
  "wide-bench": "wide-grip-barbell-bench-press", // Wide-Grip Barbell Bench Press
  "machine-incline-press": "incline-machine-chest-press", // Incline Machine Chest Press
  "machine-decline-press": "decline-machine-chest-press", // Decline Machine Chest Press
  "deadlift": "barbell-deadlift", // Barbell Deadlift
  "barbell-row": "barbell-bent-over-row", // Barbell Bent Over Row
  "t-bar-row": "chest-supported-t-bar-row", // Chest-Supported T-Bar Row
  "db-row": "dumbbell-single-arm-row", // Dumbbell Single Arm Row
  "pull-up": "pull-ups", // Pull Ups
  "chin-up": "chin-ups", // Chin Ups
  "lat-pulldown": "lat-pulldown", // Lat Pulldown
  "close-pulldown": "narrow-pulldown", // Narrow Pulldown
  "cable-row": "machine-seated-cable-row", // Machine Seated Cable Row
  "straight-pulldown": "straight-arm-lat-pulldown", // Straight-Arm Lat Pulldown
  "machine-row": "machine-neutral-row", // Machine Neutral Row
  "back-extension": "back-extension", // Back Extension
  "barbell-shrug": "barbell-shrug", // Barbell Shrug
  "db-shrug": "dumbbell-shrug", // Dumbbell Shrug
  "pendlay-row": "pendlay-row", // Pendlay Row
  "rack-pull": "barbell-rack-pull", // Barbell Rack Pull
  "barbell-pullover": "barbell-pullover", // Barbell Pullover
  "inverted-row": "inverted-row", // Inverted Row
  "wide-pull-up": "wide-grip-pull-up", // Wide-Grip Pull-Up
  "rope-straight-pulldown": "straight-arm-lat-pulldown", // Straight-Arm Lat Pulldown
  "wide-cable-row": "wide-grip-seated-cable-row", // Wide-Grip Seated Cable Row
  "machine-pulldown": "machine-pulldown", // Machine Pulldown
  "machine-pullover": "machine-lat-pullover", // Machine Lat Pullover
  "smith-row": "smith-machine-bent-over-row", // Smith Machine Bent-Over Row
  "smith-shrug": "smith-machine-standing-shrugs", // Smith Machine Standing Shrugs
  "db-bent-row": "dumbbell-row-bilateral", // Dumbbell Row Bilateral
  "db-incline-row": "dumbbell-incline-row", // Dumbbell Incline Row
  "db-deadlift": "dumbbell-deadlift", // Dumbbell Deadlift
  "reverse-barbell-row": "underhand-barbell-row", // Underhand Barbell Row
  "machine-high-row": "hammer-strength-high-row", // Hammer Strength High Row
  "machine-high-row-single": "hammer-strength-single-arm-high-row", // Single-Arm Hammer Strength High Row
  "machine-narrow-row": "machine-seated-cable-row", // Machine Seated Cable Row
  "machine-one-arm-row": "hammer-strength-single-arm-iso-lateral-row", // Single-Arm Hammer Strength Iso-Lateral Row
  "machine-back-extension": "machine-back-extension", // Machine Back Extension
  "machine-assisted-pull-up": "machine-assisted-pull-up", // Machine Assisted Pull Up
  "ohp": "barbell-overhead-press", // Barbell Overhead Press
  "db-shoulder-press": "dumbbell-seated-overhead-press", // Dumbbell Seated Overhead Press
  "machine-shoulder": "selectorized-overhead-press-machine", // Selectorized Overhead Press Machine
  "lateral-raise": "dumbbell-lateral-raise", // Dumbbell Lateral Raise
  "cable-lateral": "cable-low-single-arm-lateral-raise", // Cable Low Single Arm Lateral Raise
  "machine-lateral": "machine-lateral-raise", // Machine Lateral Raise
  "front-raise": "dumbbell-front-raise", // Dumbbell Front Raise
  "rear-delt-fly": "dumbbell-rear-delt-fly", // Dumbbell Rear Delt Fly
  "reverse-pec-deck": "reverse-pec-deck", // Reverse Pec Deck
  "face-pull": "cable-single-arm-rear-delt-row", // Cable Single Arm Rear Delt Row
  "arnold-press": "arnold-press", // Arnold Press
  "one-arm-db-press": "single-arm-dumbbell-overhead-press", // Single-Arm Dumbbell Overhead Press
  "db-push-press": "dumbbell-push-press", // Dumbbell Push Press
  "seated-lateral": "dumbbell-seated-lateral-raises", // Dumbbell Seated Lateral Raises
  "one-arm-lateral": "leaning-single-arm-dumbbell-lateral-raise", // Leaning Single Arm Lateral Raise
  "db-upright-row": "dumbbell-upright-row", // Dumbbell Upright Row
  "incline-rear-fly": "dumbbell-laying-reverse-fly", // Chest-Supported Dumbbell Rear-Delt Row
  "barbell-upright-row": "barbell-upright-row", // Barbell Upright Row
  "barbell-front-raise": "barbell-front-raise", // Barbell Front Raise
  "cable-shoulder-press": "cable-overhead-press", // Cable Overhead Press
  "cable-upright-row": "cable-upright-row", // Cable Upright Row
  "cable-front-raise": "cable-front-raise", // Cable Front Raise
  "cable-rear-fly": "cable-crossover-rear-delt-fly", // Cable Rear Delt Fly (crossover, shoulder height)
  "smith-shoulder": "smith-machine-overhead-press", // Smith Machine Overhead Press
  "plate-front-raise": "plate-front-raise", // Plate Front Raise
  "seated-ohp": "seated-barbell-military-press", // Seated Barbell Military Press
  "barbell-rear-delt-row": "barbell-rear-delt-row", // Barbell Rear Delt Row
  "db-seated-front": "dumbbell-incline-front-raise", // Dumbbell Incline Front Raise
  "lateral-to-front": "dumbbell-front-raise", // Dumbbell Front Raise
  "db-lying-rear": "dumbbell-lying-single-arm-rear-lateral-raise", // Dumbbell Lying One-Arm Rear Lateral Raise
  "machine-one-arm-shoulder": "smith-machine-single-arm-shoulder-press-seated-side-on", // Single-Arm Smith Machine Shoulder Press (seated, side-on)
  "barbell-curl": "barbell-curl", // Barbell Curl
  "ez-curl": "ez-bar-preacher-curl", // EZ Bar Preacher Curl
  "db-curl": "dumbbell-curl", // Dumbbell Curl
  "hammer-curl": "dumbbell-hammer-curl", // Dumbbell Hammer Curl
  "incline-curl": "dumbbell-incline-curl", // Dumbbell Incline Curl
  "preacher-curl": "dumbbell-preacher-curl", // Dumbbell Preacher Curl
  "cable-curl": "cable-bar-curl", // Cable Bar Curl
  "concentration-curl": "dumbbell-concentration-curl", // Dumbbell Concentration Curl
  "zottman-curl": "zottman-curl", // Zottman Curl
  "spider-curl": "spider-curl", // Spider Curl
  "drag-curl": "barbell-drag-curl", // Barbell Drag Curl
  "wide-curl": "wide-grip-barbell-curl", // Wide-Grip Barbell Curl
  "cable-hammer-curl": "cable-rope-hammer-curl", // Cable Rope Hammer Curl
  "db-alternate-curl": "dumbbell-curl", // Dumbbell Curl
  "db-seated-curl": "seated-dumbbell-curl", // Seated Dumbbell Curl
  "db-preacher": "dumbbell-preacher-curl", // Dumbbell Preacher Curl
  "cross-body-hammer": "cross-body-hammer-curl", // Cross-Body Hammer Curl
  "incline-hammer": "dumbbell-incline-hammer-curl", // Dumbbell Incline Hammer Curl
  "ez-preacher": "ez-bar-preacher-curl", // EZ Bar Preacher Curl
  "machine-preacher": "machine-preacher-curl", // Machine Preacher Curl
  "close-bench": "barbell-close-grip-bench-press", // Barbell Close Grip Bench Press
  "skull-crusher": "barbell-skullcrusher", // Barbell Skullcrusher
  "overhead-db-ext": "dumbbell-seated-overhead-tricep-extension", // Dumbbell Seated Overhead Tricep Extension
  "pushdown": "cable-bar-pushdown", // Cable Bar Pushdown
  "rope-pushdown": "cable-rope-pushdown", // Cable Rope Pushdown
  "overhead-cable-ext": "cable-rope-overhead-tricep-extension", // Cable Rope Overhead Tricep Extension
  "db-lying-ext": "dumbbell-skullcrusher", // Dumbbell Skullcrusher
  "db-kickback": "dumbbell-tricep-kickback", // Dumbbell Tricep Kickback
  "reverse-pushdown": "reverse-grip-tricep-pushdown", // Reverse-Grip Tricep Pushdown
  "one-arm-pushdown": "cable-single-arm-rope-pushdown", // Cable Single Arm Rope Pushdown
  "rope-overhead-ext": "cable-rope-overhead-tricep-extension", // Cable Rope Overhead Tricep Extension
  "cable-kickback-triceps": "cable-kickback", // Cable Kickback
  "machine-triceps": "machine-tricep-extension", // Machine Tricep Extension
  "machine-dip": "machine-dips", // Machine Dips
  "smith-close-bench": "smith-machine-close-grip-bench-press", // Smith Machine Close Grip Bench Press
  "incline-close-bench": "barbell-close-grip-bench-press", // Barbell Close Grip Bench Press
  "jm-press": "jm-press", // JM Press
  "ez-lying-ext": "ez-bar-skullcrusher", // EZ Bar Skullcrusher
  "db-two-arm-kickback": "dumbbell-tricep-kickback", // Dumbbell Tricep Kickback
  "wrist-curl": "dumbbell-wrist-curl", // Dumbbell Wrist Curl
  "reverse-curl": "reverse-grip-barbell-curl", // Reverse Grip Barbell Curl
  "farmer-walk": "dumbbell-farmer-carry", // Dumbbell Farmer Carry
  "barbell-wrist-curl": "barbell-wrist-curl", // Barbell Wrist Curl
  "barbell-reverse-wrist": "barbell-wrist-curl", // Barbell Wrist Curl
  "db-reverse-wrist": "dumbbell-wrist-extension", // Dumbbell Wrist Extension
  "wrist-roller": "wrist-roller", // Wrist Roller
  "ez-reverse-curl": "ez-bar-reverse-preacher-curl", // EZ Bar Reverse Preacher Curl
  "squat": "barbell-squat", // Barbell Squat
  "front-squat": "front-squat", // Front Squat
  "goblet-squat": "dumbbell-goblet-squat", // Dumbbell Goblet Squat
  "hack-squat": "machine-hack-squat", // Machine Hack Squat
  "leg-press": "machine-leg-press", // Machine Leg Press
  "leg-extension": "machine-leg-extension", // Machine Leg Extension
  "bulgarian-squat": "bulgarian-split-squat", // Bulgarian Split Squat
  "lunge": "dumbbell-goblet-forward-lunge", // Dumbbell Goblet Forward Lunge
  "step-up": "dumbbell-step-up-low", // Dumbbell Step-Up (Low)
  "reverse-lunge": "dumbbell-reverse-lunge", // Dumbbell Rear Lunge
  "barbell-lunge": "barbell-reverse-lunge", // Barbell Reverse Lunge
  "walking-lunge": "lunge-walking", // Walking Lunge
  "sissy-squat": "sissy-squat", // Sissy Squat
  "pistol-squat": "pistol-squat", // Pistol Squat
  "smith-squat": "smith-machine-squat", // Smith Machine Squat
  "db-squat": "dumbbell-squat", // Dumbbell Squat
  "barbell-hack": "barbell-hack-squat", // Barbell Hack Squat
  "barbell-box-squat": "barbell-box-squats", // Box Squats
  "zercher-squat": "zercher-squat", // Zercher Squat
  "barbell-bulgarian": "barbell-split-squat", // Barbell Split Squat
  "barbell-step-up": "barbell-step-up-knee-drive", // Barbell Step Up Knee Drive
  "barbell-forward-lunge": "barbell-forward-lunges", // Barbell Lunges
  "leg-press-single": "single-leg-press", // Single-Leg Press
  "hack-close": "machine-hack-squat", // Machine Hack Squat
  "romanian-deadlift": "barbell-romanian-deadlift", // Barbell Romanian Deadlift
  "db-romanian": "dumbbell-deadlift", // Dumbbell Deadlift
  "leg-curl-lying": "lying-leg-curl", // Lying Leg Curl
  "leg-curl-seated": "seated-leg-curl", // Seated Leg Curl
  "good-morning": "good-mornings", // Good Mornings
  "db-leg-curl": "dumbbell-leg-curl", // Dumbbell Leg Curl
  "single-leg-deadlift": "single-leg-dumbbell-romanian-deadlift", // Single-Leg Dumbbell Romanian Deadlift
  "barbell-stiff-deadlift": "barbell-stiff-leg-deadlifts", // Barbell Stiff Leg Deadlifts
  "db-stiff-deadlift": "dumbbell-stiff-leg-deadlift", // Stiff-Legged Dumbbell Deadlift
  "hip-thrust": "barbell-hip-thrust", // Barbell Hip Thrust
  "glute-bridge": "glute-bridge", // Glute Bridge
  "hip-abduction": "machine-hip-abduction", // Machine Hip Abduction
  "cable-kickback": "cable-kickback", // Cable Kickback
  "barbell-glute-bridge": "barbell-glute-bridge", // Barbell Glute Bridge
  "sumo-deadlift": "sumo-deadlift", // Sumo Deadlift
  "hip-adduction": "machine-hip-adduction", // Machine Hip Adduction
  "reverse-hyper": "reverse-hyperextension", // Reverse Hyperextension
  "calf-standing": "standing-calf-raise-machine", // Standing Calf Raise (Machine)
  "calf-seated": "seated-calf-raise", // Seated Calf Raise
  "calf-press": "leg-press-calf-raise", // Leg Press Calf Raise
  "calf-donkey": "bodyweight-donkey-calf-raise", // Bodyweight Donkey Calf Raise
  "calf-db-seated": "seated-calf-raise", // Seated Calf Raise
  "calf-machine-press": "horizontal-leg-press-calf-press", // Calf Press
  "calf-barbell-seated": "seated-calf-raise", // Seated Calf Raise
  "calf-db-single": "dumbbell-single-leg-calf-raise", // Dumbbell Single Leg Calf Raise
  "crunch": "crunches", // Crunches
  "cable-crunch": "kneeling-cable-crunch", // Kneeling Cable Crunch
  "hanging-leg-raise": "hanging-leg-raise", // Hanging Leg Raise
  "lying-leg-raise": "lying-straight-leg-raise", // Lying Leg Raise, straight legs
  "russian-twist": "bodyweight-russian-twist", // Bodyweight Russian Twist
  "plank": "front-plank", // Front Plank on Elbows
  "side-plank": "elbow-side-plank", // Elbow Side Plank
  "sit-up": "sit-up", // Sit-Up
  "decline-sit-up": "decline-sit-up", // Decline Sit-Up
  "bicycle-crunch": "bicycle-crunches", // Bicycle Crunches
  "reverse-crunch": "reverse-crunch", // Reverse Crunch
  "mountain-climber": "mountain-climber", // Mountain Climber
  "dead-bug": "dead-bug", // Dead Bug
  "hanging-knee-raise": "hanging-knee-raises", // Hanging Knee Raises
  "db-side-bend": "dumbbell-side-bend", // Dumbbell Side Bend
  "cable-side-bend": "cable-side-bend", // Cable Side Bend
  "machine-crunch": "machine-crunch", // Machine Crunch
  "machine-twist": "selectorized-torso-rotation-machine", // Selectorized Torso Rotation Machine
  "clean-press": "barbell-clean-and-press", // Barbell Clean And Press
  "burpee": "burpee", // Burpee
  "barbell-thruster": "barbell-thruster", // Barbell Thruster
  "power-clean": "power-clean", // Power Clean - no overhead press
  "db-snatch": "single-arm-dumbbell-snatch", // Single-Arm DB Snatch
  "guillotine-bench": "wide-grip-barbell-bench-press", // Wide-Grip Barbell Bench Press
  "underhand-pulldown": "neutral-grip-lat-pulldown", // Neutral-Grip Lat Pulldown
  "barbell-incline-row": "seal-row", // Seal Row
  "machine-shrug": "standing-calf-raise-machine-shrug", // Shrug on a standing calf raise machine
  "db-rear-delt-row": "dumbbell-laying-reverse-fly", // Chest-Supported Dumbbell Rear-Delt Row
  "external-rotation": "cable-external-rotation", // Cable External Rotation
  "machine-curl": "machine-preacher-curl", // Machine Preacher Curl
  "barbell-overhead-ext": "cable-overhead-straight-bar-extensions", // Cable Overhead Straight Bar Extensions
  "ez-overhead-ext": "ez-bar-skullcrusher", // EZ Bar Skullcrusher
  "db-standing-ext": "dumbbell-seated-overhead-tricep-extension", // Dumbbell Seated Overhead Tricep Extension
  "vbar-pushdown": "machine-cable-v-bar-push-downs", // Machine Cable V Bar Push Downs
  "assisted-dip": "machine-dips", // Machine Dips
  "barbell-seated-ext": "barbell-skullcrusher", // Barbell Skullcrusher
  "ez-close-bench": "barbell-close-grip-bench-press", // Barbell Close Grip Bench Press
  "db-incline-ext": "dumbbell-skullcrusher", // Dumbbell Skullcrusher
  "machine-overhand-dip": "machine-dips", // Machine Dips
  "barbell-wide-squat": "barbell-squat", // Barbell Squat
  "leg-press-wide": "machine-leg-press", // Machine Leg Press
  "leg-curl-kneeling": "cable-single-leg-laying-leg-curl", // Machine Single Leg Lying Leg Curl
  "glute-ham-raise": "nordic-hamstring-curl", // Nordic Hamstring Curl
  "leg-curl-alternate": "cable-single-leg-laying-leg-curl", // Machine Single Leg Lying Leg Curl
  "bench-glute-bridge": "glute-bridge", // Glute Bridge
  "cable-adduction": "machine-hip-adduction", // Machine Hip Adduction
  "barbell-lateral-lunge": "dumbbell-lateral-lunge", // Dumbbell Lateral Lunge
  "machine-hip-extension": "glute-kickback-machine", // Glute Kickback Machine
  "calf-hack": "leg-press-calf-raise", // Leg Press Calf Raise
  "calf-barbell": "smith-machine-calf-raise", // Smith Machine Calf Raise
  "calf-db": "dumbbell-single-leg-calf-raise", // Dumbbell Single Leg Calf Raise
  "calf-bodyweight": "eccentric-calf-lowers", // Eccentric Calf Lowers
  "wheel-rollout": "suspension-kneeling-rollout", // Suspension Kneeling Rollout
  "cable-reverse-crunch": "reverse-crunch", // Reverse Crunch
  "db-clean": "dumbbell-single-arm-clean-and-press", // Dumbbell Single Arm Clean And Press
};

export const movekitSlug = (exerciseId) => MOVEKIT_CLIPS[exerciseId] || null;
export const movekitVideoUrl = (exerciseId) => { const slug = movekitSlug(exerciseId); return slug ? `${MOVEKIT_BASE}${slug}/${MOVEKIT_VIDEO_FILE}` : null; };
export const movekitPosterUrl = (exerciseId) => { const slug = movekitSlug(exerciseId); return slug ? `${MOVEKIT_BASE}${slug}/${MOVEKIT_POSTER_FILE}` : null; };
