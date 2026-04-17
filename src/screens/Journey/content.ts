/**
 * Journey section peer story content.
 *
 * Stories are written in the voice of real contributors. Dialect, phrasing,
 * and informal grammar are preserved exactly as submitted. Minimum editing.
 *
 * English originals only. isiZulu, isiXhosa, Afrikaans versions must be
 * written by mother-tongue contributors — not translated from English.
 *
 * Safety review: no clinical misinformation, no crisis-risk content.
 * Clinical review: not required for written peer pieces.
 */

export interface ContentBlock {
  /** Bold section heading — renders larger, heavier */
  heading?: string;
  /** Body paragraph */
  text?: string;
}

export interface JourneyStory {
  /** Story title as the contributor named it */
  headline: string;
  /** Attribution line displayed below the headline */
  contributor: string;
  content: ContentBlock[];
}

export interface JourneyMoment {
  id: number;
  /** Short label for the list card subtitle */
  tagline: string;
  story?: JourneyStory;
  /** Shown when story is absent */
  comingSoonFormat?: string;
}

export const JOURNEY_MOMENTS: JourneyMoment[] = [
  {
    id: 1,
    tagline: 'Fear, uncertainty, and what it's okay to feel the night before.',
    story: {
      headline: 'The Night Before',
      contributor: 'Sipho — diagnosed with Type 2 diabetes 2008, above-knee amputation 2019',
      content: [
        {
          text:
            'The night before, I lay in that hospital bed and I couldn\'t sleep. I kept thinking about all the things I wouldn\'t be able to do anymore. Playing with my grandchildren. Walking to the shops. Simple things. Things I\'d done without thinking my whole life.',
        },
        {
          text:
            'My wife was asleep in the chair next to me. She\'d refused to go home. I was glad she was there even though I didn\'t know how to tell her that.',
        },
        {
          text:
            'I\'d known this was coming for a long time. My diabetes had been bad for years, and the doctors had been talking about the foot for months. But knowing it\'s coming doesn\'t really prepare you. You think it will. It doesn\'t.',
        },
        {heading: 'What I wish I\'d known that night'},
        {
          text:
            'That the fear of what was coming was worse than what actually came. That the thing I was dreading most — looking at my leg after — was hard, but I survived it. That the doctors and nurses had done this many times before and they knew what they were doing even when it didn\'t feel like anyone was in control.',
        },
        {
          text:
            'And this, which nobody told me: it\'s okay to feel relieved when it\'s over. I felt guilty about that relief. Like I wasn\'t supposed to feel it. But I\'d been in pain and fear for so long. The relief was real and it was allowed.',
        },
        {
          text:
            'If you\'re reading this the night before, or the day of, or even now looking back at that time — I want you to know that what you\'re feeling is the right thing to feel. All of it. Even the parts that don\'t make sense.',
        },
      ],
    },
  },

  {
    id: 2,
    tagline: 'Phantom pain, disorientation, and why you are not going crazy.',
    story: {
      headline: 'What Nobody Warned Me About',
      contributor: 'Thabo — road accident, left above-knee amputation 2021',
      content: [
        {
          text:
            'Nobody warned me about phantom pain. Not really. The doctor mentioned it once, quickly, like it was a footnote. "You may experience some sensation in the limb." Some sensation.',
        },
        {
          text:
            'The first night after the operation, I could feel my toes. Clearly. Painfully clearly. I kept reaching down, half-asleep, expecting to scratch them. My hand found nothing. That gap between what my brain was telling me and what was actually there — that was one of the most disorienting things I\'ve ever experienced.',
        },
        {
          text:
            'The nurses were kind but they were busy. I didn\'t want to bother them. I lay there in the dark wondering if I was going crazy.',
        },
        {
          text:
            'I wasn\'t going crazy. This is a very normal thing that happens to most people who lose a limb. The brain doesn\'t update quickly. It still has a map of the body that includes the limb, and it keeps sending signals down that path. Sometimes those signals are painless — just a strange awareness. Sometimes they hurt. Mine hurt.',
        },
        {heading: 'What helped'},
        {
          text:
            'Telling someone. The moment I said "I can still feel my toes and it\'s hurting" and a nurse said "yes, that\'s phantom pain, it\'s very common" — I felt like I could breathe again.',
        },
        {
          text:
            'Distraction. Watching something on my phone. Getting my wife to talk to me. Anything to give my brain something else to process.',
        },
        {text: 'And later, much later, the mirror therapy in this app. But that came after.'},
        {
          text:
            'If you wake up feeling your missing limb — you are not going crazy. Your brain is just catching up. Tell someone. It matters.',
        },
      ],
    },
  },

  {
    id: 3,
    tagline: 'The hardest transition — and what actually helps.',
    story: {
      headline: 'The First Week Home',
      contributor:
        'Nomvula — diabetic amputation, returned home to Limpopo after surgery in Johannesburg, 2022',
      content: [
        {
          text:
            'Coming home was the hardest part. In the hospital there were people around all the time. Nurses checking on me. Doctors making their rounds. Someone always there if something went wrong.',
        },
        {
          text:
            'Then I got home and it was just me and my mother and a list of instructions written in English that neither of us could fully understand.',
        },
        {
          text:
            'My mother is strong. She didn\'t panic. But she didn\'t know what to do either. We both pretended we were fine.',
        },
        {
          text:
            'The first morning she helped me wash and I cried. Not from pain. From the strangeness of needing help with something I\'d done alone my whole life. I felt ashamed, and then ashamed of being ashamed, because I knew she didn\'t mind, she was my mother. The feelings were not logical. They were there anyway.',
        },
        {heading: 'What I learned that week'},
        {
          text:
            'Tell your family what you need. I was too proud to ask. My mother kept hovering, not knowing if she should help or step back. When I finally said "I need you to do this specific thing, and for the rest I want to try myself" — it got easier for both of us.',
        },
        {
          text:
            'Let the pain happen. I tried to act like I wasn\'t in pain because I didn\'t want to worry her. That just made me more exhausted. You\'re allowed to say "this hurts" to the people who love you.',
        },
        {
          text:
            'Find one thing to do yourself every day. Even small. The first day I got myself a glass of water without help. That was the whole victory for the day. One thing. Every day.',
        },
        {
          text:
            'That week I also found this app. I listened to other people\'s stories before I could sleep. That helped more than I can say.',
        },
      ],
    },
  },

  {
    id: 4,
    tagline: 'Three years waiting for a prosthesis in the South African system.',
    story: {
      headline: 'Three Years',
      contributor:
        'Johannes — diabetic amputation 2018, first fitting 2021, now walking independently',
      content: [
        {
          text:
            'Nobody tells you about the wait. In all the pamphlets and the information they give you at the hospital, it says you\'ll get a prosthesis when your wound heals, when your stump is ready, when the doctors say the time is right. What they don\'t say is: the time being right and the system being ready are two very different things.',
        },
        {text: 'I waited three years.'},
        {
          text:
            'I want to tell you what those three years were actually like, because I think if I had known what was coming I would have spent that time differently. And maybe you\'re at the start of your wait, or in the middle of it, and you need to hear from someone who came out the other side.',
        },
        {heading: 'The first year: anger'},
        {
          text:
            'The first year I was angry. At the system. At my body. At my diabetes, which I blamed for everything, even though the blame was more complicated than that. I had a follow-up appointment every few months where someone would look at my stump and nod and say "not yet" and give me another date.',
        },
        {
          text:
            'I spent a lot of that year sitting. Which was the worst thing I could have done for my body, and I didn\'t know that. I thought resting was recovering. It wasn\'t. The muscles around my hip started to get weak and tight. My stump shape changed in ways I didn\'t understand.',
        },
        {
          text:
            'If I could go back I would tell that angry, sitting version of me: move. Move every day. Not a lot. But every day.',
        },
        {heading: 'The second year: learning to live in it'},
        {
          text:
            'Somewhere in the second year something shifted. I started to realise the waiting was not going to stop being real just because I wanted it to. I had to find a way to live inside it, not against it.',
        },
        {
          text:
            'I started doing the exercises. Hip raises lying on my stomach, pushing my stump up toward the ceiling. Hip movements outward and inward. Simple things that took ten minutes twice a day. My stump stayed in better shape. It gave me something to do that wasn\'t just waiting.',
        },
        {
          text:
            'I started getting out of the house. First just to the door. Then to the street. Then to the shops. On crutches, slowly. It was exhausting and sometimes humiliating when people stared. But I was not going to disappear into my house for three years.',
        },
        {heading: 'The third year: almost'},
        {
          text:
            'The third year I got the call that my fitting was being scheduled. Then it was delayed. Then scheduled again. I made peace with the fact that I would believe it when I was actually in the chair with the prosthetist. That protected me from the disappointment when it moved again.',
        },
        {text: 'And then one day it was real.'},
        {heading: 'What I want you to know'},
        {
          text:
            'The wait is real and it is unjust. You are allowed to feel the injustice of it. Don\'t let anyone tell you to be grateful or patient when the system is failing you.',
        },
        {
          text:
            'And at the same time: the wait doesn\'t have to waste you. Your body needs to stay as strong as possible for when the time comes. Your mind needs to stay connected — to other people, to things you love, to this community.',
        },
        {
          text:
            'The wait nearly broke me. It also taught me things I couldn\'t have learned any other way. I know my own strength in a way I didn\'t before.',
        },
        {text: 'Three years. I\'m on the other side. You will be too.'},
      ],
    },
  },

  {
    id: 5,
    tagline: 'What getting fitted actually feels like — the real version.',
    story: {
      headline: 'The Day I Got My Leg',
      contributor:
        'Thandi — diabetic amputation 2020, first fitting 2022, Khayelitsha (voice memo in production)',
      content: [
        {
          text:
            'I had been waiting for two years. Two years of exercises and appointments and dates that moved and hope that I had to keep choosing to hold onto. The day the call finally came, I didn\'t believe it at first. I made the woman on the phone repeat the date three times.',
        },
        {
          text:
            'The clinic was cold and smelled like plastic. The prosthetist was a quiet man who worked quickly. He had me try on the socket and walk between two parallel bars while he watched. It was nothing like walking. It was like learning to walk on someone else\'s leg.',
        },
        {
          text:
            'I want to tell you this because nobody told me: the first fitting is not the moment everything gets better. It is the beginning of a whole new learning. The prosthesis felt foreign and heavy and wrong. I cried in the taxi home.',
        },
        {heading: 'What I understand now'},
        {
          text:
            'That is normal. The brain and body take time to adjust to a new limb. The first session is not a finish line — it is the first day of the next phase.',
        },
        {
          text:
            'Three months later I was walking to the shop by myself. Six months later I walked my daughter to school on her first day. The prosthetist saw me at a follow-up and shook his head like he was surprised. I wasn\'t surprised. I had done the work.',
        },
        {
          text:
            'If your first fitting feels hard and strange and not like the miracle you imagined — you are not doing it wrong. You are at the beginning. Keep going.',
        },
      ],
    },
  },

  {
    id: 6,
    tagline: 'When the low days arrive, months into recovery.',
    story: {
      headline: 'Six Months In',
      contributor:
        'Lungelo — above-knee amputation 2020, first prosthesis 2022, contributor to NAVU peer programme',
      content: [
        {
          text:
            'Six months after I got my prosthesis, I had the worst day since I woke up in the hospital.',
        },
        {
          text:
            'I don\'t know what triggered it. It was a Saturday. I was watching my children playing in the yard and I sat down on the step and I just couldn\'t get up. Not physically — I could get up. I just didn\'t want to. I didn\'t see the point.',
        },
        {
          text:
            'I\'d been doing well. Really well. I\'d learned to walk again, slowly. I could manage the house. I\'d gone back to work part-time. People kept telling me how far I\'d come and I kept agreeing and smiling and inside something was gathering.',
        },
        {text: 'That Saturday it arrived.'},
        {
          text:
            'I sat on the step for a long time. My wife found me there and didn\'t say anything, she just sat next to me. She\'s good like that. She knew to just be there.',
        },
        {
          text:
            'What I understand now, that I didn\'t understand then: depression after amputation often doesn\'t come at the beginning. It comes later. When the crisis is over and the adrenaline of recovery is fading and you start to live inside the reality of what\'s changed — that\'s when it can hit. It hit me at six months. I\'ve spoken to others for whom it was a year. Two years.',
        },
        {
          text:
            'It is not a sign that you\'re failing. It is not a sign that things are getting worse. It is a sign that your mind is processing something enormous, and it needs help.',
        },
        {text: 'I went to speak to someone. My wife pushed me. I didn\'t want to. I\'m glad I went.'},
        {
          text:
            'If you have a day like my Saturday — don\'t sit in it alone. Tell someone. Not to fix it. Just so you\'re not sitting there by yourself.',
        },
        {text: 'The point came back. It always does. But you have to hold on for it.'},
      ],
    },
  },

  {
    id: 7,
    tagline: 'What it\'s like to be the person doing the caring.',
    story: {
      headline: 'What I Didn\'t Know How to Do',
      contributor: 'Sandra — wife of a patient who had an above-knee amputation 2021',
      content: [
        {text: 'My husband came home from the hospital and I had no idea what I was doing.'},
        {
          text:
            'I\'d spoken to a nurse before he was discharged. She gave me instructions. I nodded like I understood everything. I didn\'t want to look stupid. I didn\'t want her to think I couldn\'t manage. I went home and read the papers three times and I still wasn\'t sure.',
        },
        {
          text:
            'The first week I hovered. I followed him from room to room. I pretended I was just being nearby but really I was terrified something would happen and it would be my fault for not being there. He got irritated. I felt hurt. We didn\'t fight but we both went quiet.',
        },
        {
          text:
            'What I was doing wrong: I was looking after him like he was broken. He wasn\'t broken. He was healing, which is different. Broken things can\'t do things themselves. Healing things can — they just need time and a little help with specific things.',
        },
        {
          text:
            'When I finally asked him "what do you actually need me to do and what do you want to do yourself?" we had the most useful conversation we\'d had in weeks.',
        },
        {heading: 'He told me'},
        {text: 'Help me with the wound care in the morning — I can\'t see it clearly myself.'},
        {text: 'Don\'t help me up from the chair unless I ask — let me try.'},
        {text: 'Stop checking on me every ten minutes, it makes me feel like a child.'},
        {
          text:
            'I was relieved to have instructions. I think I\'d been so afraid of doing the wrong thing that I was doing everything, which was also the wrong thing.',
        },
        {
          text:
            'To anyone who is the person looking after an amputee: ask. Ask what they need and what they want to do themselves. And then do exactly that. Not more. Not less. It will feel like you\'re doing less than you should — but letting someone do things for themselves is also a way of helping.',
        },
        {
          text:
            'And look after yourself. You are also going through this. You are allowed to be tired and scared and to have your own feelings about what\'s happened. Those feelings don\'t need to be managed away. They just need somewhere to go.',
        },
      ],
    },
  },

  {
    id: 8,
    tagline: 'The small victories that add up — getting back to life.',
    story: {
      headline: 'The First Time I Cooked Again',
      contributor:
        'Mpho — above-knee amputation 2021, Soweto (voice memo in production)',
      content: [
        {
          text:
            'The first time I cooked a meal after coming home, I stood at the stove on crutches and made pap and chicken for my family. It took me twice as long as it used to. I spilled things. My arms ached.',
        },
        {
          text:
            'When we sat down to eat, my youngest daughter said "Mama cooked." Like an announcement. Like it meant something. It did mean something.',
        },
        {heading: 'The milestones nobody talks about'},
        {
          text:
            'People talk about walking. Walking is the milestone everyone asks about. "Are you walking yet?" But the milestones that changed my life were quieter than that.',
        },
        {
          text:
            'The first time I got myself to the bathroom in the night without waking anyone up. The first time I went to church. The first time I took a taxi alone — I stood on that pavement for twenty minutes before I got on, but I got on.',
        },
        {
          text:
            'The first time I sat with my children and was present with them, not just surviving the day. That one surprised me. I hadn\'t realised how much of my mind had been taken up by pain and worry until the day I noticed it wasn\'t anymore.',
        },
        {heading: 'What I learned about milestones'},
        {
          text:
            'You do not have to earn them. You do not have to wait until you are fully recovered, until the prosthesis fits perfectly, until you are not tired anymore. A small victory is a real victory.',
        },
        {
          text:
            'Write them down. Or tell someone. When the hard days come — and they will come — you need to be able to look back and see how far you have already walked.',
        },
        {
          text:
            'I still have hard days. But I also have a long list of things I thought I would not be able to do again, that I have now done. That list keeps growing.',
        },
      ],
    },
  },

  {
    id: 9,
    tagline: 'The honest version of what five years looks like.',
    story: {
      headline: 'Five Years On',
      contributor: 'Michael — above-knee amputation 2019, Gauteng',
      content: [
        {
          text:
            'Five years. My prosthesis has been part of my body for five years. I still don\'t always believe that sentence.',
        },
        {
          text:
            'Here is what five years actually looks like, because I think you deserve the honest version.',
        },
        {
          text:
            'Some things are genuinely fine now. I walk. Not like I used to walk — differently, with different energy, watching surfaces in a way I never did before — but I walk. I\'ve stopped apologising for how I walk. It took a few years to get there, but I\'ve stopped.',
        },
        {
          text:
            'I\'ve figured out my body in a new way. I know when my socket is fitting well and when it needs adjusting. I know when my stump skin needs more moisture. I know the difference between pain that\'s something and pain that\'s nothing. That knowledge came slowly, through a lot of trial and error and more than a few bad skin weeks.',
        },
        {
          text:
            'Some things are still hard. My hip hurts on days when the weather changes. I get tired in ways my body didn\'t used to. Some days the prosthesis feels like mine. Some days it feels like a foreign object strapped to my body. I\'ve accepted that this will probably keep happening, and that acceptance took longer than the physical recovery.',
        },
        {
          text:
            'The thing I didn\'t expect: I am proud of things I never would have noticed before. I am proud of walking into a room. I am proud of getting through a hard day. I am proud of very small things, and that has made me happier than I was before, in an unexpected way. My standards for what counts as a good day have changed. That sounds like a loss but it turned out to be something else.',
        },
        {
          text:
            'I\'m not going to tell you it all works out perfectly. I don\'t know your story. I know some people for whom it has been much harder than it was for me, and I don\'t want to promise you what I can\'t guarantee.',
        },
        {
          text:
            'What I can tell you is this: I am here. Five years in. Living a life I recognise as mine, that I didn\'t know I\'d have. That\'s the truest thing I know.',
        },
      ],
    },
  },
];
