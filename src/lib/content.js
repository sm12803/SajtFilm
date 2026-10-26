export const currentYear = new Date().getFullYear()
const photo = (id, width = 1800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
export const images = {
  hero: photo('photo-1608228070292-630a8d5bb239', 2400),
  story: photo('photo-1545056003-1f67120eceb4', 1200),
  trailer: photo('photo-1519608487953-e999c86e7455', 2200),
  making: photo('photo-1485846234645-a62644f84728', 2000),
  director: photo('photo-1478737270239-2f02b77fc618', 1400),
}
export const characters = [
  { name: 'ETHAN COLE', role: 'THE MAN WHO CAME BACK', archetype: 'WITNESS', image: photo('photo-1500648767791-00dcc994a43e', 1000), alt: 'Portrait of a man with a searching gaze, representing Ethan Cole', description: 'A former detective. A fractured memory. Twelve years after leaving Blackwell, Ethan returns to find that the city remembers everything he tried to forget.' },
  { name: 'EVELYN SHAW', role: 'THE ONE WHO KNOWS', archetype: 'SECRET', image: photo('photo-1534528741775-53994a69daeb', 1000), alt: 'Portrait of a woman looking directly at the viewer, representing Evelyn Shaw', description: 'An investigative journalist following a trail that keeps turning cold. Evelyn knows what happened that night. The question is how much she is willing to tell.' },
  { name: 'GABRIEL VALE', role: 'THE FRIEND YOU REMEMBER', archetype: 'SHADOW', image: photo('photo-1560250097-0b93528c311a', 1000), alt: 'Portrait of a composed man in a dark suit, representing Gabriel Vale', description: 'Ethan’s oldest friend and Blackwell’s most respected psychiatrist. Gabriel has spent a lifetime listening to other people’s secrets. His own are another story.' },
]
export const frames = [
  { title: 'THE CITY THAT NEVER FORGETS', image: images.hero, alt: 'A solitary figure in a misty city at night', time: '00:12:48' },
  { title: 'NO WAY BACK', image: images.story, alt: 'An empty street glistening with rain and neon light', time: '00:38:16' },
  { title: 'SOMETHING IN THE SILENCE', image: photo('photo-1448375240586-882707db888b', 1500), alt: 'A deep forest receding into darkness', time: '01:04:32' },
  { title: 'BEFORE THE LIGHT GOES OUT', image: images.trailer, alt: 'Distant city lights under an ominous night sky', time: '01:28:09' },
]

export const partners = [
  { name: 'Nocturne Pictures', logo: 'NOCTURNE', detail: 'P I C T U R E S', role: 'PRODUCTION PARTNER', mark: 'moon', description: 'Independent by instinct. A home for uncompromising stories and the filmmakers who dare to tell them.' },
  { name: 'Meridian Arts Foundation', logo: 'MERIDIAN', detail: 'A R T S  F O U N D A T I O N', role: 'FOUNDING DONOR', mark: 'diamond', description: 'Believing in the first draft, the impossible idea, and the voices that deserve to be heard.' },
  { name: 'Blackwell Film Fund', logo: 'BLACKWELL', detail: 'F I L M  F U N D', role: 'FILM SUPPORT', mark: 'arch', description: 'Opening doors for independent cinema. Supporting bold visions from the first location scout to the final frame.' },
  { name: 'Aperture Lab', logo: 'APERTURE', detail: 'C O L O U R  &  F I N I S H I N G', role: 'POST-PRODUCTION', mark: 'orbit', description: 'Finding the feeling between light and shadow. The final, meticulous touch that brings Blackwell to life.' },
  { name: 'Northline Sound', logo: 'NORTHLINE', detail: 'S O U N D  S T U D I O', role: 'SOUND PARTNER', mark: 'signal', description: 'Building worlds you can hear before you see them. Every footstep, distant siren, and unsettling silence.' },
]

// Original FRAGMENTS assets are deliberately retained in `frames` above.
// These are illustrative location plates, not photographs of an actual film set.
export const setFrames = frames.map((frame, i) => ({ ...frame, caption: ['FINDING BLACKWELL', 'WAITING FOR THE RAIN', 'THE FOREST AT FIRST LIGHT', 'ONE LAST NIGHT EXTERIOR'][i], note: ['LOCATION STUDY / NIGHT 01', 'LIGHTING STUDY / NIGHT 12', 'LOCATION STUDY / DAWN 04', 'ATMOSPHERE STUDY / NIGHT 28'][i] }))

export const productionStories = [
  { number: '01', title: 'IT BEGAN WITH\nA WRONG TURN.', kicker: 'FROM A SINGLE IMAGE TO A SCREENPLAY', image: images.story, alt: 'An empty city street used as a visual reference for the fictional city of Blackwell', copy: 'A street with no one on it. A phone ringing in an empty apartment. A man who recognises a voice he should never hear again. Writer Julia Sterling began with fragments, then spent eighteen months finding the story that connected them.', detail: 'The script grew through late-night conversations, handwritten maps, and a shared question: can a place remember what a person chooses to forget?' },
  { number: '02', title: 'WE WAITED\nFOR THE NIGHT.', kicker: 'BUILDING A CITY THAT COULD KEEP A SECRET', image: frames[2].image, alt: 'A dark forest location reference, with trees disappearing into mist', copy: 'Blackwell was assembled from forgotten corners: a station after its last train, a corridor above a closed shop, a forest road that seemed to go nowhere. The locations came first. The camera learned to listen to them.', detail: 'Across twenty-eight imagined night shoots, the crew chased the few minutes when artificial light and the first suggestion of dawn could exist in the same frame.' },
]

export const setSecrets = [
  { title: 'A CITY THAT DOESN’T EXIST', label: 'THE LOCATIONS', text: 'Blackwell is a composite. In this fictional production, three cities become one through recurring details: green streetlights, a particular kind of brick, and the same low hum of traffic. A map was drawn before a single scene was staged.' },
  { title: 'LEARNING TO SEE IN THE DARK', label: 'THE CAMERA', text: 'The imagined camera package pairs an ARRI ALEXA Mini LF with vintage spherical lenses. Gentle imperfections soften the city’s edges, while restrained camera movement keeps us close to Ethan’s uncertain point of view.' },
  { title: 'NOT ALL THE FOG WAS DIGITAL', label: 'PRACTICAL EFFECTS', text: 'Rain bars, water on asphalt, and carefully placed atmospheric haze create the fictional night exteriors. Small sources of light do the heavy lifting: a flickering sign, a passing car, a window at the far end of a street.' },
  { title: 'THE SCENE WITH NO SECOND TAKE', label: 'THE CHALLENGE', text: 'The final dawn sequence was written around a six-minute window of light. The crew rehearsed every movement in darkness, then let the changing sky dictate the pace. Some of the most unsettling moments came from simply waiting.' },
  { title: 'THE QUIETEST THING IN THE ROOM', label: 'THE SOUND', text: 'Sound designer Daniel Voss imagined recording each location twice: once during the scene, once completely empty. The second recording became a character of its own. Listen closely and Blackwell is never truly silent.' },
]
