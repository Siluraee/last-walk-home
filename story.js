const story = {
    start: {
        scene: 'street',
        chapter: 1,
        who: 'Narrator',
        line: 'The last bell rings. By the time you step outside, the sky has already turned dark. Snow gathers along the pavement in thin, untouched layers. Everyone else has hurried home, but Dani is standing beneath the streetlamp, waiting for you.',
        next: 'hello'
    },

    hello: {
        who: 'Dani',
        line: 'There you are. I was beginning to think you had left without me. It’s strange, isn’t it? We spend all day surrounded by people, and then the moment school ends, everything goes quiet.',
        choices: [
            ['I wouldn’t leave you out here alone.', 'warm'],
            ['I got distracted. Sorry.', 'distant']
        ]
    },

    warm: {
        who: 'Dani',
        line: 'You always say the right thing. Sometimes I wonder if you mean it or if you just know what people need to hear. But... I’m glad you’re here. Really.',
        next: 'walking'
    },

    distant: {
        who: 'Dani',
        line: 'It’s okay. I know you have a life outside of me. I just wish my head understood that as easily as I do.',
        next: 'walking'
    },

    walking: {
        who: 'Narrator',
        line: 'You walk side by side. Her curls catch tiny snowflakes, which melt almost as soon as they land. She pushes her hands into her pockets. Neither of you speaks for a while.',
        next: 'memory'
    },

    memory: {
        who: 'Dani',
        line: 'Do you remember when we first met? You sat next to me without asking why I was alone. I think about that more than you’d expect. It felt like somebody had finally noticed that I existed.',
        choices: [
            ['I remember. I’m glad we met.', 'memoryyes'],
            ['I didn’t realize it meant that much to you.', 'memoryno']
        ]
    },

    memoryyes: {
        who: 'Dani',
        line: 'Me too. I wish we could go back to that day sometimes. Not to change anything. Just to have it all ahead of us again.',
        next: 'porch'
    },

    memoryno: {
        who: 'Dani',
        line: 'You wouldn’t have. It was just a chair to you. It’s funny how a small thing can be somebody else’s entire world.',
        next: 'porch'
    },

    porch: {
        scene: 'porch',
        who: 'Narrator',
        line: 'Her house appears at the end of the lane. A single light burns on the porch. You stop at the gate, but Dani lingers beside you, as if she has forgotten how to say goodbye.',
        next: 'promise'
    },

    promise: {
        who: 'Dani',
        line: 'Will you text me when you get home? I know it’s not far. I just don’t like the part where I watch you leave and there’s nothing I can do but wait.',
        choices: [
            ['Of course. I promise.', 'promiseYes'],
            ['You don’t need to worry about me.', 'promiseNo']
        ]
    },

    promiseYes: {
        who: 'Dani',
        line: 'Okay. I’ll hold you to that. Get home safe, alright? And thank you for walking with me.',
        next: 'home'
    },

    promiseNo: {
        who: 'Dani',
        line: 'I know. You’re right. I worry too much. Just get home safe, please.',
        next: 'home'
    },

    // CHAPTER II

    home: {
        scene: 'bedroom',
        chapter: 2,
        who: 'Narrator',
        line: 'The warmth of your own house makes your cheeks sting. You leave your shoes by the door and climb upstairs. Outside your window, the snow keeps falling. For a moment, everything feels ordinary again.',
        next: 'homechoice'
    },

    homechoice: {
        who: 'Narrator',
        line: 'Your room is quiet. Your homework lies open on the desk, and your phone is still in your coat pocket. What do you do first?',
        choices: [
            ['Message Dani to tell her you’re home.', 'textfirst'],
            ['Get comfortable and look out the window.', 'windowfirst'],
            ['Sit at your desk and try to study.', 'studyfirst']
        ]
    },

    textfirst: {
        who: 'You',
        line: 'Made it home. Hope you’re warming up too.',
        next: 'reply'
    },

    windowfirst: {
        who: 'Narrator',
        line: 'A few minutes pass as you watch the snow blur the streetlights. You take a deep breath, reach for your phone, and send Dani a message before settling in.',
        next: 'reply'
    },

    studyfirst: {
        who: 'Narrator',
        line: 'You open your notebook, but the same sentence stares back at you. Something about the walk home keeps returning to your mind. You check your phone and let Dani know you arrived safely.',
        next: 'reply'
    },

    reply: {
        who: 'Dani · Message',
        line: 'Good. I was waiting. My house always feels so much bigger after you leave. Sorry, that sounds weird. Ignore me lol.',
        choices: [
            ['It doesn’t sound weird. Are you okay?', 'reassure'],
            ['You should get some rest, Dani.', 'rest']
        ]
    },

    reassure: {
        who: 'Dani · Message',
        line: 'I don’t know. I’m okay when I’m with you. Then I’m by myself and I start thinking about things I shouldn’t. I hate making it your problem.',
        next: 'pause'
    },

    rest: {
        who: 'Dani · Message',
        line: 'Yeah, you’re probably right. I wish I could turn my brain off as easily as the lights. I’ll try.',
        next: 'pause'
    },

    pause: {
        who: 'Narrator',
        line: 'The screen goes dark. You spend the next hour trying to settle into the evening. The radiator clicks. Snow drifts against the glass. You almost forget about the message until your phone vibrates again.',
        next: 'photo'
    },

    photo: {
        who: 'Dani · Message',
        line: 'Found something in my old notebook. Remember the stupid little stars you used to draw in the margins? I kept the page you tore out for me. I don’t think I ever told you that.',
        choices: [
            ['You still have that? That’s actually really sweet.', 'kept'],
            ['Wow, that was a long time ago.', 'old']
        ]
    },

    kept: {
        who: 'Dani · Message',
        line: 'Of course I do. There are things I throw away without thinking. And then there are things I can’t even bring myself to put in a drawer.',
        next: 'photoPause'
    },

    old: {
        who: 'Dani · Message',
        line: 'It doesn’t feel like a long time to me. I guess that’s what makes it hard when everything else moves on.',
        next: 'photoPause'
    },

    photoPause: {
        who: 'Narrator',
        line: 'You watch three dots appear and disappear. Then they appear again. For nearly a minute, no message comes through. You begin to wonder whether you should call.',
        next: 'callChoice'
    },

    callChoice: {
        who: 'Narrator',
        line: 'The snow has softened all the sounds outside. You glance at the clock. It’s getting late, but you can’t shake the feeling that Dani is trying to tell you something.',
        choices: [
            ['Call her.', 'call'],
            ['Send another text.', 'checktext'],
            ['Give her a little space.', 'space']
        ]
    },

    call: {
        who: 'Dani · Phone',
        line: 'Hey... I’m sorry. I don’t know how to say this over the phone. Can I see you? I know we were together earlier. I just need to talk to you properly.',
        next: 'invite'
    },

    checktext: {
        who: 'Dani · Message',
        line: 'I’m still here. I just deleted what I was typing three times. I don’t want to be misunderstood. Can you come over? Please?',
        next: 'invite'
    },

    space: {
        who: 'Narrator',
        line: 'You set the phone down. A few minutes later, it buzzes again. Dani has sent a new message: “Can you come over for a bit? I really need to talk.”',
        next: 'invite'
    },

    invite: {
        who: 'Dani · Message',
        line: 'There’s something I’ve been trying to tell you for a while. I think I’ll regret it if I keep pretending everything’s fine. I promise I won’t keep you long.',
        choices: [
            ['Okay. I’ll be there in a few minutes.', 'leave'],
            ['Can it wait until tomorrow?', 'tomorrow']
        ]
    },

    tomorrow: {
        who: 'Dani · Message',
        line: 'I know it’s late. I’m sorry. But I’ve spent so many tomorrows waiting to say it. Just a little while, please. Then you can go home.',
        next: 'leave'
    },

    leave: {
        who: 'Narrator',
        line: 'You pull your coat back on and turn off your lamp. As you step into the hallway, you catch yourself wondering why it suddenly feels important to remember the warmth of your room.',
        next: 'returnwalk'
    },

    returnwalk: {
        scene: 'nightstreet',
        who: 'Narrator',
        line: 'The same streets look different now. Most of the windows have gone dark. Your footprints from earlier are already disappearing under fresh snow. You follow the familiar route back to Dani’s house.',
        next: 'returnporch'
    },

    returnporch: {
        scene: 'nightporch',
        who: 'Narrator',
        line: 'The porch light is still on. Before you can knock, the door opens. Dani looks relieved, but she doesn’t smile quite the way she did earlier.',
        next: 'living'
    },

    // CHAPTER III

    living: {
        scene: 'living',
        chapter: 3,
        who: 'Dani',
        line: 'You came. I kept telling myself you would, but hearing the footsteps outside still surprised me. Come in. It’s freezing. Sorry about the mess. I wasn’t exactly expecting company when I woke up today.',
        next: 'tea'
    },

    tea: {
        who: 'Narrator',
        line: 'She takes your coat and offers you a seat. A lamp casts a small circle of light across the living room. You can hear the old clock on the wall. Dani sits across from you, turning a ring around her finger.',
        next: 'firstQuestion'
    },

    firstQuestion: {
        who: 'Dani',
        line: 'Can I ask you something without you trying to spare my feelings? I don’t want the answer you think I need. I want the one you’d give if you knew I’d never hear it. Do you ever get tired of me?',
        choices: [
            ['No. I care about you, Dani.', 'care'],
            ['Sometimes I need space, but that doesn’t mean I dislike you.', 'honest'],
            ['Why would you ask me something like that?', 'why']
        ]
    },

    care: {
        who: 'Dani',
        line: 'I want to believe that. I really do. But people can care about you and still decide they’ve had enough. It’s the part after that which scares me.',
        next: 'secondQuestion'
    },

    honest: {
        who: 'Dani',
        line: 'Thank you for being honest. I knew that was probably the answer. I just thought hearing it would make it easier to accept. It doesn’t.',
        next: 'secondQuestion'
    },

    why: {
        who: 'Dani',
        line: 'Because I’ve been trying to figure it out from every little thing you do. Every time you look away or take a little longer to answer. And I’m exhausted.',
        next: 'secondQuestion'
    },

    secondQuestion: {
        who: 'Dani',
        line: 'When you imagine your life a few years from now, am I in it? I mean actually in it. Not just somebody you remember fondly when you hear a song or find an old photograph.',
        choices: [
            ['I hope you are. I want us to stay friends.', 'futureyes'],
            ['I can’t promise what the future looks like.', 'futureno']
        ]
    },

    futureyes: {
        who: 'Dani',
        line: 'Hope. I suppose that’s all anybody can give you. I wish it were something you could put your hands around and keep.',
        next: 'unease'
    },

    futureno: {
        who: 'Dani',
        line: 'There it is. The thing I’ve been trying not to hear. And I can’t even be angry at you for saying it, can I?',
        next: 'unease'
    },

    unease: {
        who: 'Narrator',
        line: 'The clock ticks on. Dani’s hands have gone still. You look toward the hallway and notice that the porch light has gone out. The room suddenly feels much smaller.',
        next: 'lastQuestion'
    },

    lastQuestion: {
        who: 'Dani',
        line: 'If tonight were the last night we ever saw each other, what would you want me to remember about you?',
        choices: [
            ['That I cared about you, even when I didn’t know what to say.', 'lastcare'],
            ['Dani, you’re scaring me. I think I should go.', 'lastleave'],
            ['I don’t want this to be our last night.', 'laststay']
        ]
    },

    lastcare: {
        who: 'Dani',
        line: 'That’s what I wanted to hear. I think I could remember that forever.',
        next: 'final'
    },

    lastleave: {
        who: 'Dani',
        line: 'I’m sorry. I never meant to make you frightened of me. I just needed you to understand.',
        next: 'final'
    },

    laststay: {
        who: 'Dani',
        line: 'Neither do I. More than anything, I wish time would stop right here.',
        next: 'final'
    },

    final: {
        who: 'Narrator',
        line: 'You rise from the sofa. Dani follows. For a moment, neither of you moves. She looks at you with an expression you can’t quite read.',
        next: 'goodnight'
    },

    goodnight: {
        who: 'Dani',
        line: 'Goodnight.',
        next: 'death'
    }
};
