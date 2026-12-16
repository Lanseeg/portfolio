// Add one object per article. Keep its slug stable across all languages.
// locales contains title, excerpt, tags and content blocks for fr, en and br.
// Content block types are paragraph, heading and list. Set featured to true
// to include the article in the selection shown on Home.
const articles = [
  {
    slug: "concilier-strategie-achats-groupe-flexibilite-fournisseurs",
    date: "2026-12-16",
    featured: true,
    locales: {
      fr: {
        title: "Comment concilier stratégie Achats de groupe et flexibilité du portefeuille fournisseurs ?",
        excerpt: "L’analyse du portefeuille local peut aider l’acheteur à justifier un choix adapté au site. Exemple anonymisé en rubans adhésifs et résultats du portefeuille « chimie ».",
        tags: ["Stratégie Achats", "Fournisseurs", "Performance"],
        content: [
          { type: "paragraph", text: "La « Stratégie achats » d’un groupe peut-elle nuire à la flexibilité du portefeuille achats ? La flexibilité est une notion garante du bon fonctionnement et de la survie de la supply chain ; pragmatisme et réactivité en sont les maîtres mots. Quant à la « Stratégie achats » d’un groupe, que nous définirons comme une vision en amont s’appliquant localement, elle doit permettre d’améliorer les résultats globaux au prix, parfois, d’efforts importants." },
          { type: "paragraph", text: "Du niveau stratégique jusqu’au niveau opérationnel, on trouve des démarches identiques : tout d’abord, la recherche d’informations et leur centralisation. Le groupe cherche à obtenir une bonne visibilité sur les résultats de sa filiale. Un Acheteur qui se saisit d’un portefeuille effectuera en premier lieu une recherche d’informations poussée en ce qui concerne son propre segment d’achats. Ensuite, un consensus entre les différents intervenants est nécessaire ; en effet il convient que tous les organes d’un groupe parlent le même langage et aillent dans la même direction, quand bien même chacun exprimerait, dans ses orientations stratégiques, ses visions personnelles." },
          { type: "heading", text: "L’analyse locale, un appui pour justifier son choix" },
          { type: "paragraph", text: "Une fois son portefeuille analysé, l’acheteur local dispose d’éléments concrets pour défendre une décision adaptée au besoin du site. Cette analyse peut lui permettre de justifier la sélection d’un fournisseur local, même lorsqu’un fournisseur est préconisé par les donneurs d’ordre du groupe. Il ne s’agit pas d’écarter la stratégie commune par principe, mais d’étayer le choix à partir des besoins opérationnels, des coûts, des délais et des caractéristiques du marché local." },
          { type: "heading", text: "Étude de cas : un fournisseur local de rubans adhésifs" },
          { type: "paragraph", text: "L’analyse du portefeuille a permis de défendre le choix d’un fournisseur local de rubans adhésifs plutôt que celui préconisé par les donneurs d’ordre. Les arguments reposaient sur plusieurs bénéfices complémentaires :" },
          { type: "list", items: ["Des délais d’approvisionnement plus courts.", "Un produit ajusté au plus près des dimensions demandées.", "Des prix plus attractifs.", "Une diminution des stocks nécessaires."] },
          { type: "paragraph", text: "Présentés ensemble, ces éléments donnaient à l’acheteur local des arguments factuels pour expliquer sa recommandation et la mettre en regard de l’orientation groupe." },
          { type: "heading", text: "Portefeuille « chimie » : des résultats mesurables" },
          { type: "paragraph", text: "Le mémoire documente également les résultats obtenus sur un groupe de marchandises du portefeuille « chimie ». Les indicateurs de livraison et de non-qualité se sont améliorés, les problèmes de date de péremption et de conformité du produit à réception ont été supprimés, et les coûts ont baissé." },
          {
            type: "resultsChart",
            data: {
              eyebrow: "Étude de cas · portefeuille « chimie »",
              title: "Des progrès visibles sur le service et la qualité",
              summary: "Comparaison des résultats avant et après les actions de pilotage du portefeuille.",
              metrics: [
                {
                  id: "otd",
                  title: "OTD · livraisons à l’heure",
                  beforeLabel: "Avant",
                  beforeValue: 75,
                  beforeDisplay: "75 %",
                  afterLabel: "Après",
                  afterValue: 90,
                  afterDisplay: "90 %",
                  maxValue: 100,
                  scale: "0 % — 50 % — 100 %"
                },
                {
                  id: "ppm",
                  title: "Non-qualité · PPM",
                  beforeLabel: "Avant",
                  beforeValue: 5000,
                  beforeDisplay: "> 5 000",
                  beforeValueText: "Plus de 5 000 PPM",
                  afterLabel: "Après",
                  afterValue: 500,
                  afterDisplay: "500",
                  afterValueText: "500 PPM",
                  maxValue: 5000,
                  scale: "0 — 2 500 — 5 000 PPM",
                  scaleNote: "Échelle visuelle plafonnée à 5 000 PPM ; la valeur initiale était supérieure à ce seuil."
                }
              ],
              cost: {
                title: "Baisse des coûts",
                label: "Réduction constatée",
                value: 10,
                maxValue: 10,
                display: "Jusqu’à 10 %",
                scale: "Échelle visuelle : 0 à 10 %"
              },
              issuesTitle: "Problèmes supprimés après les actions",
              eliminatedIssues: ["Problèmes de date de péremption", "Problèmes de conformité à réception"],
              sourceNote: "Données du mémoire, déjà modifiées pour la confidentialité. Valeurs et libellés à valider avant publication."
            }
          },
          { type: "heading", text: "Le risque reste porté par l’acheteur local" },
          { type: "paragraph", text: "Cette capacité à argumenter est importante, car l’acheteur local reste au premier rang face aux conséquences opérationnelles de ses décisions. Des objectifs de groupe peuvent être contraignants ; leur application doit donc tenir compte du risque concret pour le site et de la performance réelle des fournisseurs." },
          { type: "heading", text: "À retenir" },
          { type: "paragraph", text: "Dans tous les cas, si les objectifs communiqués par un groupe se veulent contraignants, le premier détenteur du risque est l’acheteur. Concernant l’objectif de réduction du panel fournisseurs, on se rappellera que deux partenaires performants valent mieux qu’un fournisseur défaillant." }
        ]
      },
      en: {
        title: "How can group procurement strategy coexist with supplier-portfolio flexibility?",
        excerpt: "Local portfolio analysis can help a buyer justify a choice that fits the site. An anonymized adhesive-tape example and results from a chemicals portfolio.",
        tags: ["Procurement strategy", "Suppliers", "Performance"],
        content: [
          { type: "paragraph", text: "Can a group’s procurement strategy undermine the flexibility of its purchasing portfolio? Flexibility helps a supply chain function well and remain resilient; pragmatism and responsiveness are essential. A group procurement strategy, understood here as an upstream vision applied locally, should improve overall results, even if doing so sometimes requires significant effort." },
          { type: "paragraph", text: "From strategic to operational levels, the process follows similar steps: first, gather and centralize information. The group needs clear visibility of its subsidiaries’ results. When a buyer takes over a portfolio, they also need to investigate their own purchasing segment in depth. Next, the stakeholders need to reach a shared understanding: everyone in the group should use the same language and move in the same direction, while still being able to bring their own strategic perspective." },
          { type: "heading", text: "Local analysis helps justify a decision" },
          { type: "paragraph", text: "Once the portfolio has been analyzed, the local buyer has concrete evidence to support a decision that fits the site’s needs. This can help justify selecting a local supplier even when the group’s decision-makers recommend another one. The point is not to reject a common strategy by default, but to support the choice with operational needs, costs, lead times and the local market’s characteristics." },
          { type: "heading", text: "Case study: a local adhesive-tape supplier" },
          { type: "paragraph", text: "Portfolio analysis supported the choice of a local adhesive-tape supplier instead of the supplier recommended by the group’s decision-makers. The case was supported by several complementary benefits:" },
          { type: "list", items: ["Shorter supply lead times.", "A product tailored more closely to the requested dimensions.", "More attractive prices.", "Lower stock levels."] },
          { type: "paragraph", text: "Taken together, these points gave the local buyer factual arguments for explaining the recommendation and comparing it with the group’s direction." },
          { type: "heading", text: "Chemicals portfolio: measurable results" },
          { type: "paragraph", text: "The thesis also documents results for a group of goods within a chemicals portfolio. Delivery and non-quality indicators improved, expiry-date and incoming product-conformity issues were eliminated, and costs decreased." },
          {
            type: "resultsChart",
            data: {
              eyebrow: "Case study · chemicals portfolio",
              title: "Visible improvements in delivery and quality",
              summary: "Results before and after the portfolio-management actions.",
              metrics: [
                {
                  id: "otd",
                  title: "OTD · on-time delivery",
                  beforeLabel: "Before",
                  beforeValue: 75,
                  beforeDisplay: "75%",
                  afterLabel: "After",
                  afterValue: 90,
                  afterDisplay: "90%",
                  maxValue: 100,
                  scale: "0% — 50% — 100%"
                },
                {
                  id: "ppm",
                  title: "Non-quality · PPM",
                  beforeLabel: "Before",
                  beforeValue: 5000,
                  beforeDisplay: "> 5,000",
                  beforeValueText: "More than 5,000 PPM",
                  afterLabel: "After",
                  afterValue: 500,
                  afterDisplay: "500",
                  afterValueText: "500 PPM",
                  maxValue: 5000,
                  scale: "0 — 2,500 — 5,000 PPM",
                  scaleNote: "Visual scale capped at 5,000 PPM; the initial value was above this threshold."
                }
              ],
              cost: {
                title: "Cost reduction",
                label: "Reduction achieved",
                value: 10,
                maxValue: 10,
                display: "Up to 10%",
                scale: "Visual scale: 0 to 10%"
              },
              issuesTitle: "Issues eliminated after the actions",
              eliminatedIssues: ["Expiry-date issues", "Incoming product-conformity issues"],
              sourceNote: "Thesis data, already altered for confidentiality. Figures and wording are to be reviewed before publication."
            }
          },
          { type: "heading", text: "The local buyer remains accountable for the risk" },
          { type: "paragraph", text: "This ability to make a case matters because the local buyer is closest to the operational consequences of the decision. Group targets can be demanding, so applying them should take the site’s actual risk and supplier performance into account." },
          { type: "heading", text: "Key takeaway" },
          { type: "paragraph", text: "When a group sets demanding targets, the buyer is the first person who bears the risk. And when the aim is to reduce the supplier base, two strong partners are better than one unreliable supplier." }
        ]
      },
      br: {
        title: "Penaos kempoellaat strategiezh prenañ ur strollad ha fleksibilded roll ar pourvezerien?",
        excerpt: "Gall dielfennañ ar roll lec’hel sikour an aozer prenañ da arguziñ dibab a glot gant ezhommoù al lec’h. Skouer dizanv diwar ar ribanennoù pegus hag disoc’hoù ur roll produioù kimiek.",
        tags: ["Strategiezh ar prenañ", "Pourvezerien", "Disoc’hoù"],
        content: [
          { type: "paragraph", text: "Ha gallout a ra strategiezh prenañ ur strollad bezañ un dañjer evit fleksibilded roll ar prenadennoù? Ret eo d’ar chadenn pourveziañ mont mat ha padout; pouezus-kenañ eo ar pragmatisme hag an ober buan. Ar strategiezh prenañ a strollad, a soñjomp evel ur sell diaraok lakaet e pleustr el lec’hioù, a rank gwellaat an disoc’hoù hollek, zoken ma c’houlenn a-wechoù kalz a strivoù." },
          { type: "paragraph", text: "Eus al live strategek betek al live oberiata, heñvel eo an hentadoù: da gentañ, klask titouroù ha kreizennat anezho. Ar strollad a glask kaout ur sell sklaer war disoc’hoù e is-filialoù. Pa gemer un aozer prenañ ur roll en e garg, e klasko da gentañ titouroù don diwar-benn e dachenn brenañ. Goude-se, ret eo kaout emglev etre an holl dud a gemer perzh: ret eo d’an holl gevrennadoù en ur strollad komz ar memes yezh ha mont war-zu an hevelep pal, daoust ma c’hall pep hini degas e soñj strategek dezhañ." },
          { type: "heading", text: "Sikour a ra an dielfennadenn lec’hel da arguziñ un dibab" },
          { type: "paragraph", text: "Ur wech ma vez bet dielfennet ar roll, en deus an aozer prenañ lec’hel titouroù resis evit difenn un diviz a glot gant ezhommoù al lec’h. Gallout a ra an dielfennadenn-mañ sikour anezhañ da arguziñ dibab ur pourvezer lec’hel, zoken pa vez kinniget unan all gant ar strollad. N’eo ket kaoz da nac’hañ ar strategiezh boutin dre ziouer, met da ziazezañ an dibab war ezhommoù oberiat, koust, amzerioù pourveziañ ha perzhioù ar marc’had lec’hel." },
          { type: "heading", text: "Skouer : ur pourvezer lec’hel a ribanennoù pegus" },
          { type: "paragraph", text: "Gant dielfennadenn ar roll e oa bet tu da zifenn dibab ur pourvezer lec’hel a ribanennoù pegus, e-lec’h an hini kinniget gant ar strollad. Diazezet e oa an arguzennoù war meur a vad klokaus:" },
          { type: "list", items: ["Amzerioù pourveziañ berrroc’h.", "Ur produ azasaet tostoc’h ouzh ar mentoù goulennet.", "Prizioù gwelloc’h.", "Stokoù izeloc’h."] },
          { type: "paragraph", text: "Gant an holl elfennoù-se e oa bet arguzennoù fetis gant an aozer prenañ lec’hel evit displegañ e ginnig ha keñveriañ anezhañ gant hent ar strollad." },
          { type: "heading", text: "Roll ar produioù kimiek : disoc’hoù muzulius" },
          { type: "paragraph", text: "Notennet eo bet er memor ivez disoc’hoù ur strollad produioù eus ur roll « kimiezh ». Gwelloc’h e teuas an disoc’hoù war an delivroù hag ar produioù direizh ; dilamet e voe ar gudenn gant deiziadoù diamzeret ha gant ar c’hontammadur pa zegouezhe ar produioù. Izeloc’h e teuas ar c’houst ivez." },
          {
            type: "resultsChart",
            data: {
              eyebrow: "Skouer · roll ar produioù « kimiezh »",
              title: "Gwellaat war an delivroù hag ar c’hvalite",
              summary: "Keñveriañ an disoc’hoù a-raok hag a-goude an oberoù war ar roll.",
              metrics: [
                {
                  id: "otd",
                  title: "OTD · delivroù en amzer",
                  beforeLabel: "A-raok",
                  beforeValue: 75,
                  beforeDisplay: "75 %",
                  afterLabel: "Goude",
                  afterValue: 90,
                  afterDisplay: "90 %",
                  maxValue: 100,
                  scale: "0 % — 50 % — 100 %"
                },
                {
                  id: "ppm",
                  title: "Produioù direizh · PPM",
                  beforeLabel: "A-raok",
                  beforeValue: 5000,
                  beforeDisplay: "> 5 000",
                  beforeValueText: "Ouzhpenn 5 000 PPM",
                  afterLabel: "Goude",
                  afterValue: 500,
                  afterDisplay: "500",
                  afterValueText: "500 PPM",
                  maxValue: 5000,
                  scale: "0 — 2 500 — 5 000 PPM",
                  scaleNote: "Harziet eo ar skeul gwelet ouzh 5 000 PPM ; an talvoud kentañ a oa uheloc’h eget ar vevenn-mañ."
                }
              ],
              cost: {
                title: "Digresk ar c’houst",
                label: "Distaol tizhet",
                value: 10,
                maxValue: 10,
                display: "Betek 10 %",
                scale: "Skeul gwelet : eus 0 da 10 %"
              },
              issuesTitle: "Kudennoù dilamet goude an oberoù",
              eliminatedIssues: ["Kudennoù deiziadoù diamzeret", "Kudennoù kempoell ar produ pa zegouezh"],
              sourceNote: "Roadennoù ar memor, kemmet dija evit ar c’huzh. Talvoudoù ha gerioù da wiriañ a-raok embann."
            }
          },
          { type: "heading", text: "An aozer prenañ lec’hel a zoug ar riskl da gentañ" },
          { type: "paragraph", text: "Pouezus eo gallout arguziñ an dibab, rak an aozer prenañ lec’hel a vez tostoc’h ouzh efedoù oberiat e zivizoù. Gallout a ra palioù ar strollad bezañ strizh ; ret eo neuze kemer e kont ar riskl gwirion evit al lec’h hag ar perzhusted gwirion eus ar pourvezerien." },
          { type: "heading", text: "Da zerc’hel soñj" },
          { type: "paragraph", text: "Pa vez strizh ar palioù roet gant ur strollad, an aozer prenañ eo an hini kentañ o tougen ar riskl. Ha pa glasker bihanaat niver ar pourvezerien, gwelloc’h eo kaout daou geveler efedus eget ur pourvezer dic’houest." }
        ]
      }
    }
  }
];

export default articles;
