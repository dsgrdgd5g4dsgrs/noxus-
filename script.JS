// Rules data
const rules = [
    {
        title: "Mass RP",
        icon: "users",
        color: "bg-indigo-600",
        description: "Creating unrealistic scenarios with too many participants (e.g., entire gangs appearing suddenly). Keep roleplay realistic.",
        examples: ["Hia fach katdkhol par exemple l chi street dyal chi gang , khassek tdir bli ra kaynin bezaaaaf dyal les membres tema ola comico donc khassek t3amel bhalla kaynin",]
    },
    {
        title: "Power Gaming",
        icon: "zap",
        color: "bg-yellow-600",
        description: "Ignoring realistic reactions to actions taken against your character.",
        examples: ["Hya Caractere Dyalk Kt2lm WMkder Htachi Reaction W Mkt3tich 9ima lhyatk Par exemple Ktn9z mn chi sta7 3aali wla drti accident wndti 3adi madrti 7ta reaction",]
    },
    {
        title: "Meta Gaming",
        icon: "monitor",
        color: "bg-red-600",
        description: "Using out-of-character (OOC) information in roleplay.",
        examples: ["Hya Thaz Chi Info Mn <HRP> otb9ha F Rp Bhal < Discord + YT + Stream.. >",]
    },
    {
        title: "Troll",
        icon: "smile",
        color: "bg-green-600",
        description: "Disrupting roleplay with non-serious behavior.",
        examples: ["Hya Tb9a Tstafz Fchi Wa7d B7al Matalan Tb9a Tmchi Tjbd F Police Bach Itb3ok..",]
    },
    {
        title: "Red Zone Rules",
        icon: "alert-octagon",
        color: "bg-red-800",
        description: "Special restrictions for high-risk areas (gang territories, illegal activities).",
        examples: ["Homa Points illegal ola droba dyal gangs etc.., fin khask tkhaf 3la 7yatk tmak fdok blays",]
    },
    {
        title: "Safe Zone Rules",
        icon: "shield",
        color: "bg-blue-600",
        description: "Protected areas where violent/illegal RP is prohibited.",
        examples: ["Hospitals", "Police stations", "Government buildings"]
    },
    {
        title: "Free Kill",
        icon: "skull",
        color: "bg-gray-600",
        description: "Killing another player without valid RP reason.",
        examples: ["katmchi t9tl chi wa7d bla sabab",]
    },
    {
        title: "Revenge Kill",
        icon: "repeat",
        color: "bg-purple-600",
        description: "Returning to kill someone after your character died.",
        examples: ["Mli ki 9etlek chi wahed katrj3 lih T3awd t9etlo alors que normalement fach katmout katnssa chno w9e3 lik w kifach 7ta mti",]
    },
    {
        title: "Mixed RP-HRP",
        icon: "code",
        color: "bg-pink-600",
        description: "Mixing in-game (RP) and out-of-game (HRP) communication.",
        examples: ["Hia fach katkhelet l hrp -hors RP- m3a RP w nta kathdr fl game",]
    },
    {
        title: "No Fear RP",
        icon: "eye-off",
        color: "bg-orange-600",
        description: "Not showing appropriate fear responses.",
        examples: ["Hiya fach makatkhafch 3la rassk fach yjbd 3lik chi wa7d weapons , ila knti f tomo w w9af 3lik chi wahed andek l7a9 threb , ila 9tlek w nta hrban f had le cas mort RP",]
    },
    {
        title: "Car Kill",
        icon: "car",
        color: "bg-teal-600",
        description: "Unrealistic vehicle attacks.",
        examples: ["Par exemple thz tonobil w tb9a tdrb bnadm normalment khask tsog mzyan wtkon realistic",]
    },
    {
        title: "Force RP",
        icon: "lock",
        color: "bg-amber-600",
        description: "Forcing unwilling players into RP scenarios.",
        examples: ["Hiya tforci 3la chi 7d ydirlk chi haja wla ydir m3ak chi haja w howa mabaghuich",]
    },
    {
        title: "Win RP/Crying",
        icon: "award",
        color: "bg-rose-600",
        description: "Prioritizing winning over good RP.",
        examples: ["Hia tkun baghi gha trbe7 w matkunch katrda anak khsserti f chi action par exemple wahd Ty7k WBditi Tbki ( Dayr Cheat Dayr Auto Aim..)"]
    },
    {
        title: "Back to Safe Zone",
        icon: "home",
        color: "bg-emerald-600",
        description: "Fleeing to safe zones to escape RP consequences.",
        examples: ["Hya par exemple chi wahed tab3k baghi igrisik ola ibraquique w Rje3ti l safe zones",]
    },
    {
        title: "Back to Red Zone",
        icon: "alert-circle",
        color: "bg-fuchsia-600",
        description: "Returning to dangerous areas after escaping.",
        examples: ["Hya par exemple Chfrti Chi Dar Ola Drti iChi Brakage Otb3ok Police Ohrbti Lihom Ldrb Dyalkom",]
    },
    {
        title: "Legal/Illegal Consistency",
        icon: "scale",
        color: "bg-cyan-600",
        description: "Maintaining character alignment with their role.",
        examples: ["ya par exemple Ana Perso Dyali Legal okandir des actions illegal exemple: ktrobi les houses ola ktgrissi bnadm etc..",]
    },
    {
        title: "Use Bug/Glitch",
        icon: "cpu",
        color: "bg-lime-600",
        description: "Exploiting game errors for advantage.",
        examples: ["Hya Tder Chi Bug Wla Chi Glitch B9iti Kt Usih Bach Trb7 Mno Exemple Flos ( La 7slti Ghadi NCleariw Inventory Kamla WDkchi Kaml Li Jm3tih And Ban..)",]
    },
    {
        title: "Coherence RP",
        icon: "book",
        color: "bg-violet-600",
        description: "Maintaining consistent character stories.",
        examples: ["Hya Mktb9ch Story Dyalk Wla Story Gang Dyalk EX : Nta Mn United States WKdwe B Sbnyoli Wla Nta Dayr F Story 3mrk 22 WKdwe BSot Rajl Kbir 3ndo Fog 60",]
    },
    {
        title: "ALT+F4",
        icon: "power",
        color: "bg-gray-700",
        description: "Disconnecting to avoid RP consequences.",
        examples: ["Hya Ktkhrj Mn Game Bach Thrb Mn Chi 3o9oba EX : Hzo 3lik Chi Gangsters Chi Weapons Nta Khrjti Mn Game",]
    },
    {
        title: "Just Talking",
        icon: "mic-off",
        color: "bg-amber-800",
        description: "Not properly engaging in RP scenarios.",
        examples: ["Hiya Mli Ktkhli Mic Mhlol Dima WMktsdoch ' ( Ila Bghiti Tgol Chi Haja Golha W Sd Mic Bach Myw93ch Chi Zda3..)",]
    },
    {
        title: "Language RP",
        icon: "message-square",
        color: "bg-sky-600",
        description: "Using improper RP terminology.",
        examples: ["Hiya Mli Mkdwech Bl Mostala7at Dyl Roleplay Exemple Kan 3ndk Lag Bzf WGlti LSa7bk Bli Rani Mlagi  >'", "< Khask Tgol Rani Mshd.."]
    },
    {
        title: "Toxic RP",
        icon: "frown",
        color: "bg-red-700",
        description: "Harassing other players OOC.",
        examples: ["Hya Fach katoxica 3la bnadm f7ala dyal do3f ex : ", "Tikon Person Tay7 WNta Ktb9a Tlo7 Lih Lhedra !"]
    },
    {
        title: "Drive By",
        icon: "target",
        color: "bg-pink-700",
        description: "Shooting from moving vehicles (prohibited).",
        examples: ["Hya Interdit tiri b sla7 mn wst tomobil",]
    },
    {
        
        title: "Bunny Jump",
        icon: "activity",
        color: "bg-green-700",
        description: "Excessive jumping/running (unrealistic movement).",
        examples: ["Hya Tb9a Dima Ghi Tjri WTn9z Exemple Nta F Comico Bghiti Tmchi Station Ktb9a Tjri W Tn9z", ]
    },
    {
        title: "Carjacking",
        icon: "key",
        color: "bg-orange-700",
        description: "Stealing vehicles without proper RP.",
        examples: ["Hya Kykon Chi Wahd Sayg Exemple Chi tomo wla bike WKthbto Bla Reason",]
   
    },
    {
        title: "Cheat",
        icon: "alert-octagon",
        color: "bg-red-900",
        description: "Using any form of hack/cheat.",
        examples: ["Aimbots", "Speed hacks", "Wallhacks"]
    },
    {
        title: "No Fear Guns",
        icon: "gun",
        color: "bg-gray-800",
        description: "Fear rules for different weapon types.",
        examples: ["1 Pistol = Fear", "2 Knives = Fear", "Job weapons = No Fear"]
    }
];

// Populate rule cards
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.grid');
    
    rules.forEach((rule, index) => {
        const card = document.createElement('div');
        card.className = `rule-card rounded-xl overflow-hidden shadow-lg ${rule.color} bg-opacity-10 border ${rule.color.replace('bg', 'border')} backdrop-blur-sm`;
        card.style.animationDelay = `${index * 0.05}s`;
        
        card.innerHTML = `
            <div class="p-6">
                <div class="flex items-center mb-4">
                    <div class="p-3 rounded-lg ${rule.color} mr-4">
                        <i data-feather="${rule.icon}" class="text-white"></i>
                    </div>
                    <h3 class="text-2xl font-bold">${rule.title}</h3>
                </div>
                <p class="text-gray-300 mb-4">${rule.description}</p>
                <div class="bg-black bg-opacity-30 rounded-lg p-4">
                    <h4 class="font-semibold text-sm uppercase tracking-wider mb-2 text-${rule.color.replace('bg-', '')}">Examples</h4>
                    <ul class="text-sm space-y-1">
                        ${rule.examples.map(ex => `<li class="flex items-start">
                            <i data-feather="chevron-right" class="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-${rule.color.replace('bg-', '')}"></i>
                            <span>${ex}</span>
                        </li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
    
    feather.replace();
});