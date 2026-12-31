

const memories = [
    {
        month: "JANUARY · 01",
        title: "A quiet beginning",
        story: `January was a simple month for our friendship.
        We didn't communicate much. We hardly talked,
        and our conversations were just simple.
        At that time, we didn't know how special
        this friendship would become.`
    },

    {
        month: "FEBRUARY · 02",
        title: "Slowly getting closer",
        story: `February was a little different.
        Slowly, slowly our friendship started growing.
        We began talking more than before.
        It was just the beginning of something
        that became special to both of us.`
    },

    {
        month: "MARCH · 25",
        title: "Our best month ❤️",
        story: `March was definitely the best month
        of our friendship in 2026.
        We went to Hyderabad and spent some
        beautiful time together.
        We took our first picture at Charminar
        and also visited the temple.
        Those little moments became some of
        my favourite memories of this year.`
    },

    {
        month: "APRIL · 04",
        title: "More conversations",
        story: `April was when our communication
        started improving.
        We slowly became more comfortable
        with each other, and our friendship
        continued growing.`
    },

    {
        month: "MAY · 05",
        title: "Another chapter",
        story: `May was another chapter in our year.
        We continued our journey of friendship
        and collected more little moments together.`
    },

    {
        month: "JUNE · 06",
        title: "Holiday days",
        story: `June was when our semester ended
        and our holidays started.
        We didn't talk every day, but even after
        some situations, we stayed okay with each other.
        Sometimes friendship is not about talking
        every single day.`
    },

    {
        month: "JULY · 13",
        title: "A little difficult, but special",
        story: `July was a big test for our friendship.
        On your birthday, I couldn't come,
        and for the first time you got angry with me.
        But finally, on July 15, we met.
        I gave you a gift, and I really hope
        it made you happy.
        Even though the month had some difficult
        moments, that meeting became special.`
    },

    {
        month: "AUGUST · 13",
        title: "Celebration and memories",
        story: `August was another beautiful month.
        We celebrated Rithu's birthday together
        and spent some happy moments.
        Another month, another set of memories
        added to our friendship.`
    },

    {
        month: "SEPTEMBER · 03",
        title: "My birthday month",
        story: `September was my birthday month.
        You wanted to celebrate my birthday,
        but because of exams and some situations,
        our celebration got delayed.
        Still, you gave me a valuable gift.
        That gift made me really happy,
        because your effort meant a lot to me.`
    },

    {
        month: "OCTOBER · 10",
        title: "The month of fights",
        story: `Ohhh October!
        This was when our fights started,
        especially during the Dussehra season.
        We fought a lot, argued and sometimes
        things didn't go well between us.
        It wasn't our easiest month.`
    },

    {
        month: "NOVEMBER · 16",
        title: "A little distance",
        story: `November was our semester exam time.
        Honestly, we hardly talked to each other.
        There was so much going on,
        and our communication became very less.
        It was one of those quiet chapters
        in our friendship.`
    },

    {
        month: "DECEMBER · 17",
        title: "Finding our way back",
        story: `Finally, December!
        After all those fights, arguments
        and misunderstandings, we slowly
        started talking again.
        We didn't let all those situations
        completely end our friendship.
        And here we are, ending 2026
        with another chance to make memories.`
    }
];

let currentMemory = 0;

function startReflection() {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("memories").classList.remove("hidden");

    showMemory();
}

function showMemory() {
    const memory = memories[currentMemory];

    document.getElementById("month").innerText = memory.month;
    document.getElementById("memoryTitle").innerText = memory.title;
    document.getElementById("memoryStory").innerText = memory.story;

    document.getElementById("progress").innerText =
        `${currentMemory + 1} / ${memories.length}`;

    document.getElementById("nextButton").innerText =
        currentMemory === memories.length - 1
        ? "FINISH ↗"
        : "NEXT MONTH →";
}

function nextMemory() {
    if (currentMemory < memories.length - 1) {
        currentMemory++;
        showMemory();
    } else {
        document.getElementById("memories").classList.add("hidden");
        document.getElementById("final").classList.remove("hidden");
    }
}

function previousMemory() {
    if (currentMemory > 0) {
        currentMemory--;
        showMemory();
    }
}
