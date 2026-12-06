/* ============================================================
   BACMASTER — data/ingenierie-dd.js
   Cours et flashcards — Ingénierie & Développement Durable (I2D)
   Spécialité STI2D — 9h/semaine
   ============================================================ */

PREBUILT["Ingénierie & Dév. Durable"] = {

"Les 3 champs : Énergie, Information, Matière": {
cours:"<div class=\"attention-box\">En I2D, on n'étudie pas un objet « en vrac » : on l'analyse avec <strong>trois regards complémentaires</strong> — Énergie, Information, Matière. Pour chaque produit, tu dois savoir répondre à : <em>« d'où vient l'énergie et où va-t-elle ? comment le système sait-il ce qui se passe et décide-t-il ? de quoi est-il fait et pourquoi ? »</em>.</div>\n\n<h3>0. Le point de départ : la matière d'œuvre</h3>\n<p>Un système technique existe pour <mark>apporter une valeur ajoutée à une matière d'œuvre</mark> (ce qu'il transforme, déplace ou traite). Ex : un lave-linge agit sur le <em>linge sale</em> ; une trottinette sur une <em>personne à déplacer</em> ; un distributeur sur des <em>produits à délivrer</em>. Pour y parvenir, il utilise de l'énergie et de l'information.</p>\n<div class=\"formula-box\">\n<strong>Chaîne d'information</strong> : Acquérir → Traiter → Communiquer<br>\n<strong>Chaîne d'énergie</strong> : Alimenter → Distribuer → Convertir → Transmettre → <em>Agir sur la matière d'œuvre</em><br>\nLes deux chaînes travaillent ensemble : l'information <mark>commande</mark> l'énergie.\n</div>\n\n<h3>1. Champ Énergie</h3>\n<p>On étudie comment un système <strong>stocke, distribue, convertit et transmet</strong> l'énergie.</p>\n<table class=\"formula-table\">\n<tr><th>Fonction</th><th>Rôle</th><th>Exemple : vélo à assistance électrique</th></tr>\n<tr><td>Alimenter</td><td>fournir ou stocker l'énergie</td><td>batterie</td></tr>\n<tr><td>Distribuer</td><td>acheminer l'énergie, la moduler</td><td>contrôleur / variateur</td></tr>\n<tr><td>Convertir</td><td>changer de forme d'énergie</td><td>moteur (électrique → mécanique)</td></tr>\n<tr><td>Transmettre</td><td>adapter et transmettre le mouvement</td><td>réducteur, chaîne, pignons</td></tr>\n<tr><td>Agir</td><td>agir sur la matière d'œuvre</td><td>roue qui entraîne le vélo</td></tr>\n</table>\n<p>Autres convertisseurs : moteur thermique (chimique → mécanique), panneau solaire (lumière → électrique), vérin (pneumatique ou hydraulique → mécanique).</p>\n\n<h3>Les grandeurs à connaître</h3>\n<div class=\"formula-box\">\nPuissance électrique : $P = U \\times I$ (en W, avec $U$ en V et $I$ en A)<br>\nÉnergie : $E = P \\times t$ (en J si $t$ en s ; en Wh si $t$ en h) &nbsp;; &nbsp;$1\\ \\text{Wh} = 3\\,600\\ \\text{J}$<br>\nRendement : $\\eta = \\dfrac{P_{utile}}{P_{absorbée}}$ (jamais supérieur à $1$, souvent donné en %)\n</div>\n<div class=\"retenir-box\"><strong>Rendement d'une chaîne :</strong> quand plusieurs éléments sont en série, leurs rendements se <mark>multiplient</mark> : $\\eta_{total} = \\eta_1\\times\\eta_2\\times\\dots$ Ex : moteur $0{,}85$ et réducteur $0{,}9$ donnent $0{,}85\\times 0{,}9 = 0{,}765$, soit $76{,}5\\ \\%$ : plus il y a d'éléments, plus on perd.</div>\n<p><strong>Exemple.</strong> Une batterie de $36\\ \\text{V}$ et $10\\ \\text{Ah}$ stocke $36\\times 10 = 360\\ \\text{Wh}$, soit $360\\times 3\\,600 = 1\\,296\\,000\\ \\text{J} = 1{,}296\\ \\text{MJ}$.</p>\n\n<h3>2. Champ Information</h3>\n<p>On étudie comment un système <strong>acquiert, traite et communique</strong> des données.</p>\n<ul>\n<li><strong>Acquérir</strong> : un <em>capteur</em> convertit une grandeur physique (température, distance, position, lumière) en signal électrique.</li>\n<li><strong>Traiter</strong> : un microcontrôleur ou une carte programmable (Arduino, Raspberry Pi) exécute un programme (algorithme) et décide.</li>\n<li><strong>Communiquer</strong> : vers l'utilisateur (écran, voyant, son = <em>interface homme-machine</em>, IHM) ou vers d'autres systèmes (filaire : bus CAN, I2C ; sans fil : Wifi, Bluetooth, radio).</li>\n</ul>\n\n<h3>3. Champ Matière</h3>\n<p>On étudie le <strong>choix, la transformation et le comportement des matériaux</strong>.</p>\n<ul>\n<li><strong>Familles</strong> : métalliques, polymères (plastiques), céramiques, composites, matériaux biosourcés.</li>\n<li><strong>Propriétés mécaniques</strong> : résistance, rigidité, dureté, ductilité, élasticité.</li>\n<li><strong>Procédés</strong> : usinage, moulage / injection, impression 3D, découpe laser, assemblage.</li>\n</ul>\n<div class=\"formula-box\">Masse volumique : $\\rho = \\dfrac{m}{V}$ donc $m = \\rho\\times V$<br>\nOrdres de grandeur : acier $\\approx 7\\,850\\ \\text{kg/m}^3$ &nbsp;·&nbsp; aluminium $\\approx 2\\,700\\ \\text{kg/m}^3$ &nbsp;·&nbsp; polymères courants $\\approx 900$ à $1\\,400\\ \\text{kg/m}^3$</div>\n<p><strong>Exemple.</strong> Une barre de section $4\\ \\text{cm}^2$ et de longueur $1\\ \\text{m}$ a un volume de $4\\times 10^{-4}\\ \\text{m}^3$. En acier : $m = 7\\,850\\times 4\\times 10^{-4}\\approx 3{,}14\\ \\text{kg}$ ; en aluminium : $m = 2\\,700\\times 4\\times 10^{-4} = 1{,}08\\ \\text{kg}$. L'aluminium est presque <strong>3 fois plus léger</strong> pour le même volume : c'est pourquoi on le choisit pour un cadre de vélo.</p>\n<p><strong>Choisir un matériau :</strong> on part du cahier des charges (contraintes mécaniques, masse, coût, impact environnemental, recyclabilité) et on compare avec une <em>matrice de choix pondérée</em> (comme pour choisir une idée).</p>\n\n<h3>4. Les 3 champs interagissent</h3>\n<div class=\"retenir-box\">À l'examen, on te demande souvent comment les <mark>trois champs</mark> se relient dans un même produit : un choix dans un champ a des conséquences dans les autres.</div>\n<ul>\n<li>Un moteur qui chauffe (Énergie : pertes) impose des matériaux qui supportent la chaleur et parfois un refroidissement (Matière).</li>\n<li>Un matériau plus léger (Matière) réduit l'énergie nécessaire pour déplacer le produit (Énergie) et allonge l'autonomie.</li>\n<li>Un capteur de pédalage (Information) permet au contrôleur de régler la puissance du moteur (Énergie).</li>\n</ul>\n\n<h3>5. Erreurs à éviter</h3>\n<div class=\"attention-box\">\n❌ Classer un moteur dans « Information » parce qu'il est commandé : il <em>convertit</em> de l'énergie.<br>\n❌ Confondre énergie ($\\text{Wh}$, $\\text{J}$) et puissance ($\\text{W}$).<br>\n❌ Calculer un rendement en divisant l'énergie absorbée par l'énergie utile (c'est l'inverse : utile / absorbée).<br>\n❌ Additionner les rendements d'une chaîne au lieu de les multiplier.<br>\n❌ Oublier de convertir les unités ($\\text{cm}^2\\to\\text{m}^2$, $\\text{h}\\to\\text{s}$) avant de calculer.\n</div>",
exercices:[
{niveau:"Facile",
 enonce:"<p>Une trottinette électrique possède un moteur, une batterie, un capteur de vitesse et un cadre en aluminium. Classe chacun de ces éléments dans le bon champ (Énergie/Information/Matière).</p>",
 aide:"Le moteur et la batterie produisent/convertissent quoi ? Le capteur acquiert quoi ? Le cadre est fait de quoi ?",
 correction:"<p><strong>Énergie</strong> : batterie (source), moteur (convertisseur électrique→mécanique)</p><p><strong>Information</strong> : capteur de vitesse (acquisition d'une grandeur physique)</p><p><strong>Matière</strong> : cadre en aluminium (matériau métallique, choisi pour sa légèreté et sa résistance)</p>"},
{niveau:"Moyen",
 enonce:"<p>Explique pourquoi un rendement énergétique est toujours inférieur à 1 (jamais égal à 1 ni supérieur), en citant au moins une cause physique concrète.</p>",
 aide:"Pense à ce qui se passe physiquement lors de toute conversion d'énergie (frottements, résistance électrique...) — cette énergie \"perdue\" part sous quelle forme ?",
 correction:"<p>Le rendement est toujours inférieur à 1 car toute conversion d'énergie s'accompagne de <mark>pertes</mark>, principalement sous forme de <strong>chaleur</strong> (dissipée par frottements mécaniques, résistance électrique dans les câbles/moteurs, échauffement des composants). Il est physiquement impossible de convertir 100% d'une énergie en une autre forme utile — c'est un principe fondamental de la thermodynamique.</p>"},
{niveau:"Difficile",
 enonce:"<p>Un vélo à assistance électrique a un moteur avec une puissance absorbée de 400 W et une puissance utile de 320 W. Calcule son rendement, puis explique en quoi ce rendement pourrait influencer le choix des autres composants (champ Matière) du vélo.</p>",
 aide:"Rendement η = Puissance utile / Puissance absorbée. Pense ensuite : que devient l'énergie perdue (80W) ? Comment cela peut-il influencer le choix des matériaux du moteur/cadre (dissipation thermique, résistance à la chaleur) ?",
 correction:"<p>$\\eta = \\frac{320}{400} = 0{,}8$ soit un rendement de <strong>80%</strong>.</p><p>Les 20% restants (80 W) sont dissipés en chaleur au niveau du moteur. Cela influence directement le champ <strong>Matière</strong> : il faut choisir des matériaux capables de résister à cette chaleur (bon comportement thermique) et parfois prévoir un système de refroidissement, ce qui montre bien l'interaction entre les 3 champs — un choix énergétique a des conséquences sur le choix des matériaux.</p>"},
{niveau:"Moyen",
 enonce:"<p>Un vélo à assistance électrique est équipé d'une batterie $36\\ \\text{V}$, $10\\ \\text{Ah}$. Son moteur absorbe une puissance de $250\\ \\text{W}$.<br>1) Calcule l'énergie stockée dans la batterie en Wh puis en J.<br>2) Calcule l'intensité du courant absorbée par le moteur.<br>3) Combien de temps le moteur peut-il fonctionner à cette puissance (en h puis en min) ?</p>",
 aide:"E = U × capacité (Ah). I = P / U. La durée est l'énergie divisée par la puissance : t = E / P.",
 correction:"<p>1) $E = 36\\times 10 = 360\\ \\text{Wh}$, soit $360\\times 3\\,600 = 1\\,296\\,000\\ \\text{J} = 1{,}296\\ \\text{MJ}$.</p><p>2) $I = \\dfrac{P}{U} = \\dfrac{250}{36}\\approx 6{,}9\\ \\text{A}$.</p><p>3) $t = \\dfrac{E}{P} = \\dfrac{360}{250} = 1{,}44\\ \\text{h}$, soit environ $86$ minutes. (Vérification avec $10\\ \\text{Ah}/6{,}94\\ \\text{A} \\approx 1{,}44\\ \\text{h}$ ✓.)</p>"},
{niveau:"Moyen",
 enonce:"<p>On compare deux barres de même forme : section $4\\ \\text{cm}^2$, longueur $1{,}5\\ \\text{m}$, l'une en acier ($\\rho = 7\\,850\\ \\text{kg/m}^3$), l'autre en aluminium ($\\rho = 2\\,700\\ \\text{kg/m}^3$). Calcule la masse de chacune. Quel est l'intérêt de l'aluminium pour un vélo ? Quelle autre propriété doit-on vérifier avant de le choisir ?</p>",
 aide:"Volume = section × longueur, avec la section convertie en m² (1 cm² = 10⁻⁴ m²). Puis m = ρ × V.",
 correction:"<p>$S = 4\\ \\text{cm}^2 = 4\\times 10^{-4}\\ \\text{m}^2$ donc $V = 4\\times 10^{-4}\\times 1{,}5 = 6\\times 10^{-4}\\ \\text{m}^3$.</p><p>Acier : $m = 7\\,850\\times 6\\times 10^{-4} = 4{,}71\\ \\text{kg}$. Aluminium : $m = 2\\,700\\times 6\\times 10^{-4} = 1{,}62\\ \\text{kg}$.</p><p>L'aluminium est presque <strong>3 fois plus léger</strong> : moins de masse à déplacer, donc moins d'énergie nécessaire et une meilleure autonomie. Mais il faut vérifier qu'il est <strong>assez résistant et assez rigide</strong> pour supporter les efforts (limite élastique, module d'Young) : la légèreté ne suffit pas.</p>"},
{niveau:"Difficile",
 enonce:"<p>Dans un vélo à assistance électrique, le moteur a un rendement $\\eta_1 = 0{,}8$ et la transmission un rendement $\\eta_2 = 0{,}9$. La batterie est de $360\\ \\text{Wh}$. On souhaite fournir une puissance utile de $180\\ \\text{W}$ à la roue.<br>1) Calcule le rendement global de la chaîne.<br>2) Quelle puissance faut-il demander à la batterie ?<br>3) Quelle est l'autonomie (en minutes) à cette puissance ?<br>4) Où part l'énergie « perdue » et quelle conséquence cela a-t-il sur les matériaux ?</p>",
 aide:"Rendement global = produit des rendements. Puissance absorbée = puissance utile / rendement global. Autonomie = énergie / puissance.",
 correction:"<p>1) $\\eta = 0{,}8\\times 0{,}9 = 0{,}72$ (soit $72\\ \\%$).</p><p>2) $P_{abs} = \\dfrac{P_{utile}}{\\eta} = \\dfrac{180}{0{,}72} = 250\\ \\text{W}$.</p><p>3) $t = \\dfrac{360}{250} = 1{,}44\\ \\text{h}\\approx 86\\ \\text{min}$.</p><p>4) Les pertes valent $250 - 180 = 70\\ \\text{W}$ : elles partent sous forme de <strong>chaleur</strong> (échauffement du moteur, frottements dans la transmission). Il faut donc choisir des matériaux qui supportent cet échauffement et prévoir, si besoin, une dissipation de la chaleur : c'est une interaction Énergie → Matière.</p>"}
],
flashcards:[
{q:"Les 3 champs d'analyse en I2D",a:"Énergie (produire/convertir), Information (acquérir/traiter/communiquer), Matière (choisir/transformer les matériaux)."},
{q:"Chaîne d'énergie — étapes",a:"Alimenter → Distribuer → Convertir → Transmettre → Agir (action mécanique)."},
{q:"Chaîne d'information — étapes",a:"Acquérir (capteur) → Traiter (microcontrôleur) → Communiquer."},
{q:"Rendement énergétique η",a:"η = Puissance utile / Puissance absorbée. Toujours inférieur à 1 à cause des pertes (chaleur, frottements)."},
{q:"Rôle d'un capteur",a:"Acquérir une grandeur physique (température, distance, position...) et la convertir en signal exploitable (souvent électrique)."},
{q:"Exemple de convertisseur d'énergie",a:"Moteur électrique : convertit l'énergie électrique en énergie mécanique. Vérin : convertit énergie pneumatique/hydraulique en mécanique."},
{q:"5 familles de matériaux",a:"Métalliques, polymères (plastiques), céramiques, composites, matériaux biosourcés."},
{q:"Propriétés mécaniques principales d'un matériau",a:"Résistance (à la rupture), rigidité, dureté, ductilité (déformation sans rupture), élasticité."},
{q:"Critères de choix d'un matériau",a:"Contraintes mécaniques à supporter, coût, masse, impact environnemental, recyclabilité — définis dans le cahier des charges."},
{q:"Communication filaire vs sans fil — exemples",a:"Filaire : bus CAN, I2C. Sans fil : Wifi, Bluetooth, radiofréquence."},
{q:"Qu'est-ce que la matière d'œuvre ?",a:"Ce que le système transforme, déplace ou traite pour lui apporter une valeur ajoutée (ex : le linge dans un lave-linge)."},
{q:"Comment les chaînes d'énergie et d'information travaillent-elles ensemble ?",a:"L'information (capteurs, traitement) commande l'énergie (distribution, conversion) pour agir sur la matière d'œuvre."},
{q:"Rôle de « Distribuer » dans la chaîne d'énergie",a:"Acheminer l'énergie et la moduler selon les ordres de la commande (ex : contrôleur, variateur, contacteur, distributeur pneumatique)."},
{q:"Rôle de « Transmettre » dans la chaîne d'énergie",a:"Adapter et transmettre le mouvement vers l'effecteur (réducteur, chaîne, courroie, pignons)."},
{q:"Puissance électrique : formule",a:"P = U × I (watts, avec U en volts et I en ampères)."},
{q:"Énergie : formule et conversion Wh → J",a:"E = P × t (Wh si t en heures, J si t en secondes). 1 Wh = 3 600 J."},
{q:"Énergie stockée par une batterie (36 V, 10 Ah)",a:"E = U × capacité = 36 × 10 = 360 Wh = 1,296 MJ."},
{q:"Rendement de plusieurs éléments en série",a:"Les rendements se multiplient : η_total = η₁ × η₂ × … Ex : 0,85 × 0,9 = 0,765 (76,5 %)."},
{q:"Masse volumique : formule",a:"ρ = m / V, donc m = ρ × V (kg/m³ avec m en kg et V en m³)."},
{q:"Masses volumiques : acier et aluminium",a:"Acier ≈ 7 850 kg/m³ ; aluminium ≈ 2 700 kg/m³ : l'aluminium est presque 3 fois plus léger à volume égal."},
{q:"IHM : définition",a:"Interface Homme-Machine : moyen de communiquer entre l'utilisateur et le système (écran, boutons, voyants, son)."},
{q:"Exemple d'interaction entre les champs Énergie et Matière",a:"Un moteur chauffe (pertes énergétiques) : il faut choisir des matériaux résistants à la chaleur, voire un refroidissement."}
]},

"Développement durable & cycle de vie produit": {
cours:"<div class=\"attention-box\">Quand on conçoit un produit aujourd'hui, la question n'est plus seulement « est-ce que ça marche ? » mais aussi <strong>« quel est son impact sur toute sa vie, et que devient-il à la fin ? »</strong>. Ce chapitre te donne les outils pour répondre : piliers du développement durable, analyse du cycle de vie, éco-conception et stratégies de fin de vie.</div>\n\n<h3>1. Les 3 piliers du développement durable</h3>\n<div class=\"formula-box\">Le développement durable répond aux besoins du présent <mark>sans compromettre ceux des générations futures</mark>. Il repose sur 3 piliers indissociables :<br>\n<strong>1. Environnemental</strong> — préserver les ressources et les écosystèmes<br>\n<strong>2. Social</strong> — équité, conditions de travail, accès aux biens et services<br>\n<strong>3. Économique</strong> — viabilité et rentabilité des activités</div>\n<p>Quand deux piliers se rencontrent, on obtient : <strong>vivable</strong> (environnemental + social), <strong>viable</strong> (environnemental + économique), <strong>équitable</strong> (social + économique). Le développement durable est au centre des trois.</p>\n\n<h3>2. Le cycle de vie et l'ACV</h3>\n<p>L'<strong>Analyse du Cycle de Vie (ACV)</strong> évalue l'impact environnemental d'un produit à chaque étape, <mark>« du berceau à la tombe »</mark> (méthode normalisée par les normes ISO 14040 et 14044).</p>\n<ol>\n<li><strong>Extraction</strong> des matières premières</li>\n<li><strong>Fabrication</strong> (production, assemblage)</li>\n<li><strong>Transport et distribution</strong> (emballage, acheminement)</li>\n<li><strong>Utilisation</strong> (énergie consommée, entretien, consommables)</li>\n<li><strong>Fin de vie</strong> (réemploi, recyclage, élimination)</li>\n</ol>\n<div class=\"retenir-box\">Certains cours comptent le <strong>transport comme une étape à part</strong> (6 étapes : extraction, transport, fabrication, distribution, utilisation, fin de vie), d'autres le regroupent avec la distribution (5 étapes). Suis toujours <mark>la liste de ton professeur</mark> ; l'important est de ne <strong>jamais oublier une étape</strong>.</div>\n<p>Une ACV compare des produits <em>à service rendu égal</em> (« unité fonctionnelle », par exemple « boire 1 000 cafés ») et mesure plusieurs impacts : <strong>émissions de gaz à effet de serre</strong> (en kg de CO₂ équivalent), <strong>consommation d'énergie</strong>, <strong>consommation d'eau</strong>, <strong>épuisement des ressources</strong> non renouvelables, <strong>production de déchets</strong>.</p>\n<div class=\"attention-box\">Surprise fréquente : pour beaucoup d'appareils électriques, <strong>l'étape qui pèse le plus n'est pas la fabrication mais l'utilisation</strong> (consommation d'énergie sur des années) ; pour d'autres (smartphone), c'est au contraire la fabrication. L'ACV sert justement à <em>mesurer</em> au lieu de supposer.</div>\n\n<h3>3. Éco-conception : agir dès la conception</h3>\n<p>L'<strong>éco-conception</strong> intègre l'environnement <mark>dès la phase de conception</mark>, car c'est là que se décident l'essentiel des impacts futurs. Leviers :</p>\n<ul>\n<li><strong>Moins de matière</strong> : alléger, simplifier, supprimer les pièces inutiles.</li>\n<li><strong>De meilleurs matériaux</strong> : recyclés, recyclables, biosourcés, peu de mélanges difficiles à séparer.</li>\n<li><strong>Moins d'énergie à l'usage</strong> : meilleur rendement, veille réduite.</li>\n<li><strong>Durée de vie allongée</strong> : produit robuste, <em>réparable</em> et <em>démontable</em> (vis plutôt que colle, pièces détachées disponibles).</li>\n<li><strong>Fin de vie prévue</strong> : facile à trier, à recycler, à reconditionner.</li>\n</ul>\n<p>Le contraire est l'<strong>obsolescence programmée</strong> : concevoir un produit pour qu'il devienne inutilisable plus vite (délit en France). En France, l'<strong>indice de réparabilité</strong> (note sur 10 affichée sur certains produits comme les smartphones ou lave-linge) aide le consommateur à choisir.</p>\n\n<h3>4. Économie linéaire ou circulaire</h3>\n<div class=\"formula-box\"><strong>Linéaire</strong> : extraire → fabriquer → utiliser → <em>jeter</em>.<br>\n<strong>Circulaire</strong> : les produits et matières <mark>bouclent</mark> : réparer, réutiliser, reconditionner, recycler pour limiter l'extraction de ressources neuves.</div>\n\n<h3>5. Que faire d'un produit en fin de vie ? Règle des « R »</h3>\n<div class=\"formula-box\">Réduire → Réparer → Réutiliser → Reconditionner → Recycler → Valoriser (énergie) → Éliminer<br>Du <strong>meilleur</strong> choix environnemental (le déchet qu'on ne produit pas) au <strong>moins bon</strong>.</div>\n<p>La hiérarchie officielle européenne de traitement des déchets va dans le même sens : <strong>prévention</strong> (produire moins de déchets) → <strong>préparation au réemploi</strong> → <strong>recyclage</strong> → <strong>autre valorisation</strong> (notamment énergétique) → <strong>élimination</strong>.</p>\n<ul>\n<li><strong>Réemploi</strong> : on réutilise le produit tel quel pour le même usage.</li>\n<li><strong>Recyclage</strong> : on retraite la matière pour fabriquer un nouveau produit.</li>\n<li><strong>Valorisation énergétique</strong> : on brûle le déchet pour récupérer de l'énergie.</li>\n</ul>\n<p>Pour les appareils électriques et électroniques, la réglementation (<strong>DEEE</strong>) impose leur collecte et leur recyclage séparés, financés par le <em>producteur</em> (principe de responsabilité élargie du producteur).</p>\n\n<h3>6. Cahier des charges & besoin</h3>\n<p>Tout projet démarre par l'expression d'un <strong>besoin</strong>, formalisé dans un <strong>cahier des charges fonctionnel (CdCF)</strong> qui liste les fonctions attendues et les contraintes (normes, budget, délais, <mark>impact environnemental</mark>). L'éco-conception se décide donc <em>dès</em> le cahier des charges.</p>\n\n<h3>7. Erreurs à éviter</h3>\n<div class=\"attention-box\">\n❌ Juger l'impact d'un produit sur <strong>une seule étape</strong> (seulement la fabrication, ou seulement l'usage).<br>\n❌ Confondre <strong>réemploi</strong> (même produit, même usage) et <strong>recyclage</strong> (la matière est retraitée).<br>\n❌ Croire que « recyclable » veut dire « recyclé » : encore faut-il que la filière de collecte existe.<br>\n❌ Ne regarder que le pilier environnemental en oubliant les piliers social et économique.<br>\n❌ Penser que « biosourcé » signifie automatiquement « meilleur » : l'ACV peut montrer l'inverse.\n</div>",
exercices:[
{niveau:"Facile",
 enonce:"<p>Classe ces actions selon la règle des \"R\", de la meilleure à la moins bonne option : donner un vieux vélo à un ami / réduire ses achats de vêtements neufs / recycler une bouteille en plastique.</p>",
 aide:"Reprends l'ordre exact de la règle des R vu dans le cours : Réduire → Réparer → Réutiliser → ... → Recycler.",
 correction:"<p><strong>Ordre correct</strong> :</p><p>1. Réduire ses achats de vêtements neufs (meilleure option — évite de consommer de nouvelles ressources)</p><p>2. Donner un vieux vélo à un ami (réemploi/réutilisation)</p><p>3. Recycler une bouteille en plastique (dernière option avant élimination — nécessite de retraiter la matière)</p>"},
{niveau:"Moyen",
 enonce:"<p>Deux produits ont le même prix et la même fonction, mais l'un a été éco-conçu et l'autre non. Donne 2 différences concrètes que tu pourrais observer entre les deux produits.</p>",
 aide:"Pense aux critères de l'éco-conception vus dans le cours : quantité de matériaux utilisés, type de matériaux, durée de vie, possibilité de réparation/démontage...",
 correction:"<p><strong>Différence 1</strong> : le produit éco-conçu utilisera probablement <mark>moins de matière première</mark> et des matériaux recyclables ou biosourcés, alors que l'autre pourrait utiliser des matériaux composites difficiles à recycler.</p><p><strong>Différence 2</strong> : le produit éco-conçu sera pensé pour être <mark>facilement démontable et réparable</mark> (vis plutôt que colle, pièces détachées disponibles), augmentant sa durée de vie, alors que l'autre sera peut-être conçu pour être remplacé rapidement (obsolescence).</p>"},
{niveau:"Difficile",
 enonce:"<p>Explique en quoi l'ACV (Analyse du Cycle de Vie) peut parfois donner des résultats contre-intuitifs — par exemple, pourquoi une tasse réutilisable en plastique peut avoir un impact environnemental plus important qu'une tasse jetable en carton si elle n'est utilisée que 2 ou 3 fois.</p>",
 aide:"L'ACV prend en compte TOUTES les étapes, y compris la fabrication initiale. Pense à la quantité de ressources et d'énergie nécessaires pour fabriquer chaque type de tasse, puis divise par le nombre d'utilisations réelles.",
 correction:"<p>Une tasse réutilisable nécessite généralement <mark>plus de ressources et d'énergie à la fabrication</mark> qu'une tasse jetable (matériaux plus solides, procédés plus complexes). Son avantage environnemental ne se révèle que si elle est utilisée <strong>de nombreuses fois</strong>, ce qui \"amortit\" cet impact initial sur un grand nombre d'utilisations.</p><p>Si elle n'est utilisée que 2-3 fois avant d'être jetée, l'impact total (fabrication + fin de vie) peut être supérieur à celui de plusieurs tasses jetables en carton, plus simples à produire. C'est pour cela que l'ACV raisonne toujours sur <mark>l'ensemble du cycle de vie</mark>, jamais sur une seule étape isolée (ici, la fabrication initiale ne suffit pas à juger).</p>"},
{niveau:"Facile",
 enonce:"<p>Associe chaque exemple à un pilier du développement durable (environnemental, social ou économique) :<br>a) une usine installe des filtres pour réduire ses rejets ;<br>b) une entreprise garantit de bonnes conditions de travail à ses sous-traitants ;<br>c) un produit est vendu à un prix qui permet à l'entreprise d'être rentable.</p>",
 aide:"Environnemental = ressources et écosystèmes ; social = équité et conditions de travail ; économique = rentabilité et viabilité.",
 correction:"<p>a) <strong>Environnemental</strong> (réduire la pollution).</p><p>b) <strong>Social</strong> (conditions de travail, équité).</p><p>c) <strong>Économique</strong> (viabilité et rentabilité).</p><p>Les trois piliers sont <em>indissociables</em> : un produit très écologique mais trop cher ne se vendra pas, un produit rentable mais polluant n'est pas durable.</p>"},
{niveau:"Moyen",
 enonce:"<p>Un lave-linge est étudié par ACV (valeurs <strong>fictives</strong> pour s'entraîner). Impact total sur 10 ans : fabrication $350\\ \\text{kg}$ de CO₂ éq., transport et distribution $50\\ \\text{kg}$, utilisation $1\\,000\\ \\text{kg}$, fin de vie $100\\ \\text{kg}$.<br>1) Calcule l'impact total et la part de chaque étape.<br>2) Sur quelle étape faut-il agir en priorité pour réduire l'impact ?<br>3) Propose une action d'éco-conception pour cette étape.</p>",
 aide:"Additionne les quatre valeurs, puis divise chaque étape par le total. L'étape la plus lourde est celle sur laquelle l'effort sera le plus rentable.",
 correction:"<p>1) Total : $350 + 50 + 1\\,000 + 100 = 1\\,500\\ \\text{kg}$ de CO₂ éq. Parts : fabrication $350/1500\\approx 23\\ \\%$ ; transport $50/1500\\approx 3\\ \\%$ ; utilisation $1000/1500\\approx 67\\ \\%$ ; fin de vie $100/1500\\approx 7\\ \\%$.</p><p>2) L'<strong>utilisation</strong> pèse près de $67\\ \\%$ : c'est là qu'il faut agir en priorité.</p><p>3) Par exemple : améliorer le rendement du moteur et du chauffage de l'eau, proposer un programme économe, optimiser la quantité d'eau chauffée. (Toute action cohérente qui diminue la consommation d'énergie ou d'eau à l'usage est valable.)</p>"},
{niveau:"Difficile",
 enonce:"<p>On compare une tasse jetable en carton et une tasse réutilisable (valeurs <strong>fictives</strong>). Tasse jetable : $20\\ \\text{g}$ de CO₂ éq. par tasse. Tasse réutilisable : $600\\ \\text{g}$ à la fabrication, puis $5\\ \\text{g}$ à chaque utilisation (lavage).<br>1) Exprime l'impact total de chacune pour $n$ utilisations.<br>2) À partir de combien d'utilisations la tasse réutilisable devient-elle plus favorable que les tasses jetables ?<br>3) Que conclure sur le rôle de l'ACV ?</p>",
 aide:"Jetable : 20 × n. Réutilisable : 600 + 5 × n. Cherche la valeur de n pour laquelle l'impact réutilisable devient strictement plus petit.",
 correction:"<p>1) Jetable : $I_j(n) = 20\\,n$. Réutilisable : $I_r(n) = 600 + 5\\,n$.</p><p>2) $$\\begin{aligned} I_r(n) < I_j(n) &\\Leftrightarrow 600 + 5n < 20n \\\\ &\\Leftrightarrow 600 < 15n \\Leftrightarrow n > 40 \\,. \\end{aligned}$$ Pour $n = 40$ les deux sont égales ($800\\ \\text{g}$ chacune) : la tasse réutilisable devient plus favorable <strong>à partir de la 41<sup>e</sup> utilisation</strong>.</p><p>3) La tasse réutilisable « paie » son impact de fabrication seulement si on l'utilise assez longtemps. L'ACV permet de <strong>chiffrer ce seuil</strong> au lieu de supposer qu'« réutilisable = écologique » : tout dépend de l'usage réel.</p>"}
],
flashcards:[
{q:"Les 3 piliers du développement durable",a:"Environnemental (ressources/écosystèmes), Social (équité), Économique (viabilité). Indissociables."},
{q:"ACV — définition",a:"Analyse du Cycle de Vie : évalue l'impact environnemental d'un produit à chaque étape, de l'extraction des matières premières à la fin de vie."},
{q:"Les 5 étapes du cycle de vie d'un produit",a:"Extraction des matières premières → Production → Distribution → Utilisation → Fin de vie."},
{q:"Empreinte carbone",a:"Quantité totale de CO₂ équivalent émise par un produit ou une activité sur l'ensemble de son cycle de vie."},
{q:"Éco-conception",a:"Démarche qui intègre les critères environnementaux dès la phase de conception d'un produit (matériaux, durée de vie, recyclabilité)."},
{q:"Règle des \"R\" — fin de vie (ordre de priorité)",a:"Réduire > Réparer > Réutiliser > Reconditionner > Recycler > Valoriser énergétiquement > Éliminer."},
{q:"Cahier des charges fonctionnel (CdCF)",a:"Document qui formalise le besoin : liste les fonctions attendues du produit et les contraintes à respecter (normes, coût, délai, environnement)."},
{q:"Différence recyclage / réemploi",a:"Réemploi : le produit est réutilisé tel quel pour le même usage. Recyclage : la matière est retraitée pour fabriquer un nouveau produit."},
{q:"Vivable, viable, équitable : à quels piliers correspondent-ils ?",a:"Vivable = environnemental + social. Viable = environnemental + économique. Équitable = social + économique."},
{q:"Normes de l'ACV",a:"ISO 14040 et ISO 14044."},
{q:"Unité fonctionnelle (ACV)",a:"Le service rendu qui sert de base de comparaison entre produits (ex : « boire 1 000 cafés »)."},
{q:"Impacts mesurés par une ACV",a:"Gaz à effet de serre (kg CO₂ équivalent), énergie consommée, eau, épuisement des ressources, déchets…"},
{q:"Cycle de vie : 5 ou 6 étapes ?",a:"Selon les cours, le transport est compté à part (6 étapes) ou regroupé avec la distribution (5 étapes). On suit la liste du professeur et on n'oublie aucune étape."},
{q:"Leviers de l'éco-conception",a:"Moins de matière, meilleurs matériaux (recyclés, recyclables), moins d'énergie à l'usage, durée de vie allongée (réparable, démontable), fin de vie prévue."},
{q:"Obsolescence programmée",a:"Conception d'un produit pour qu'il devienne inutilisable plus vite. C'est un délit en France."},
{q:"Indice de réparabilité",a:"Note sur 10 affichée sur certains produits (smartphones, lave-linge…) pour informer le consommateur de la facilité de réparation."},
{q:"Économie linéaire vs circulaire",a:"Linéaire : extraire, fabriquer, utiliser, jeter. Circulaire : on boucle (réparer, réutiliser, reconditionner, recycler) pour limiter les ressources neuves."},
{q:"Hiérarchie européenne de traitement des déchets",a:"Prévention → préparation au réemploi → recyclage → autre valorisation (énergétique) → élimination."},
{q:"DEEE",a:"Déchets d'équipements électriques et électroniques : collectés et recyclés séparément, avec financement par le producteur (responsabilité élargie du producteur)."},
{q:"Valorisation énergétique",a:"Brûler le déchet pour récupérer de l'énergie : mieux que l'élimination, mais moins bon que le recyclage ou le réemploi."}
]},

"Structures & résistance des matériaux": {
cours:"<div class=\"attention-box\">Quand on conçoit une pièce, deux erreurs sont possibles : la faire <strong>trop faible</strong> (elle casse ou se déforme) ou <strong>trop forte</strong> (gaspillage de matière, de masse et d'argent). La résistance des matériaux (RDM) donne les outils pour trouver le bon compromis : <mark>identifier l'effort, calculer la contrainte, la comparer à ce que le matériau supporte</mark>.</div>\n\n<h3>1. Les efforts fondamentaux</h3>\n<div class=\"formula-box\">\n<strong>Traction</strong> : la pièce est étirée dans le sens de sa longueur (ex : un câble qui soutient une charge).<br>\n<strong>Compression</strong> : la pièce est écrasée (ex : un pilier qui supporte un toit).<br>\n<strong>Flexion</strong> : la pièce se courbe sous une charge perpendiculaire à sa longueur (ex : une étagère chargée de livres).<br>\n<strong>Torsion</strong> : la pièce est tordue autour de son axe (ex : un arbre de transmission, un tournevis).<br>\n<strong>Cisaillement</strong> : deux forces opposées et décalées « tranchent » la pièce (ex : des ciseaux, un rivet ou un boulon).\n</div>\n<div class=\"retenir-box\">Une même pièce subit souvent <mark>plusieurs</mark> efforts en même temps (une poutre de pont : flexion <em>et</em> cisaillement). Savoir les identifier un par un est la première étape avant tout calcul.</div>\n\n<h3>2. La contrainte</h3>\n<div class=\"formula-box\">$\\sigma = \\dfrac{F}{S}$ &nbsp;&nbsp; $F$ en newtons (N), $S$ en m² → $\\sigma$ en pascals (Pa)</div>\n<p>La contrainte est l'effort <mark>rapporté à la surface</mark> qui le supporte : à force égale, une pièce de grande section subit une contrainte plus faible.</p>\n<div class=\"retenir-box\"><strong>Astuce unités :</strong> $1\\ \\text{MPa} = 1\\ \\text{N/mm}^2$. Si tu mets $F$ en N et $S$ en <strong>mm²</strong>, tu obtiens directement $\\sigma$ en <strong>MPa</strong>. Ex : $4\\,000\\ \\text{N}$ sur $200\\ \\text{mm}^2$ ($=2\\ \\text{cm}^2$) donne $\\sigma = 4000/200 = 20\\ \\text{MPa}$.</div>\n\n<h3>3. Comportement d'un matériau : l'essai de traction</h3>\n<p>On tire une éprouvette de plus en plus fort et on mesure la contrainte et la déformation :</p>\n<ul>\n<li><strong>Zone élastique</strong> : si on relâche, la pièce reprend sa forme. Elle va jusqu'à la <mark>limite élastique $R_e$</mark>.</li>\n<li><strong>Zone plastique</strong> : au-delà de $R_e$, la déformation devient <strong>permanente</strong>.</li>\n<li><strong>Rupture</strong> : atteinte pour la résistance à la rupture $R_m$ (toujours supérieure à $R_e$).</li>\n</ul>\n<p>Ordre de grandeur : un acier de construction courant (S235) a $R_e\\approx 235\\ \\text{MPa}$.</p>\n\n<h3>4. Rigidité : le module d'Young et la loi de Hooke</h3>\n<div class=\"formula-box\">$\\sigma = E\\times\\varepsilon$ &nbsp;&nbsp; avec &nbsp;&nbsp; $\\varepsilon = \\dfrac{\\Delta L}{L_0}$ (allongement relatif, sans unité)</div>\n<p>$E$ (module d'Young, en GPa) mesure la <mark>rigidité</mark> : plus il est grand, moins la pièce se déforme pour une même contrainte. Acier : $E\\approx 200\\ \\text{GPa}$ ; aluminium : $E\\approx 70\\ \\text{GPa}$ ; caoutchouc : très faible.</p>\n<p><strong>Exemple.</strong> Une barre d'acier de $2\\ \\text{m}$ soumise à $\\sigma = 100\\ \\text{MPa}$ : $\\varepsilon = \\dfrac{100\\times 10^6}{200\\times 10^9} = 5\\times 10^{-4}$, donc $$\\begin{aligned} \\Delta L &= \\varepsilon\\times L_0 = 5\\times 10^{-4}\\times 2 = 1\\times 10^{-3}\\ \\text{m} \\\\ &= 1\\ \\text{mm} \\,. \\end{aligned}$$</p>\n<div class=\"attention-box\"><strong>Rigidité ≠ résistance.</strong> Un matériau peut être rigide mais cassant, ou souple mais très résistant. $E$ renseigne sur la déformation ; $R_e$ et $R_m$ renseignent sur ce qu'il supporte avant de se déformer durablement ou de casser.</div>\n\n<h3>5. Le coefficient de sécurité</h3>\n<div class=\"formula-box\">$s = \\dfrac{R_e}{\\sigma_{max}}$ &nbsp;&nbsp; avec $\\sigma_{max}$ la contrainte maximale réellement subie par la pièce.<br>\nCondition de résistance : $\\sigma_{max}\\leq \\sigma_{adm} = \\dfrac{R_e}{s}$ avec $s>1$ choisi par le concepteur.</div>\n<p>On prend $s > 1$ pour garder une marge face aux incertitudes : qualité du matériau, charges imprévues, usure, fatigue. Plus le risque est grave (ascenseur, pont), plus $s$ est élevé.</p>\n\n<h3>6. Dimensionner une pièce (calcul à l'envers)</h3>\n<p>Souvent, on ne cherche pas $\\sigma$ mais la <strong>section minimale</strong> : on part de $\\sigma_{adm}$ et on calcule $S_{min} = \\dfrac{F}{\\sigma_{adm}}$.</p>\n<p><strong>Exemple.</strong> Une barre en acier S235 soumise à une traction de $F = 23{,}5\\ \\text{kN}$ avec $s = 2$. $\\sigma_{adm} = \\dfrac{235}{2} = 117{,}5\\ \\text{MPa}$. $S_{min} = \\dfrac{23\\,500}{117{,}5} = 200\\ \\text{mm}^2$, soit $2\\ \\text{cm}^2$ (en N et en mm², le résultat est directement en mm²).</p>\n\n<h3>7. Flexion : où mettre la matière ?</h3>\n<p>En flexion, la matière située <strong>loin de l'axe neutre</strong> (au centre de la section) travaille le plus. C'est pourquoi on utilise des <strong>tubes</strong> et des <strong>profilés en I ou en U</strong> plutôt que des barres pleines : à masse égale, ils résistent bien mieux à la flexion.</p>\n\n<h3>8. Simplifier avant de calculer</h3>\n<p>En bureau d'études, on modélise toujours la structure réelle par un <strong>schéma simplifié</strong> (poutre, appuis, charges ponctuelles ou réparties) avant de calculer. Cette étape de modélisation décide du sens du calcul qui suit.</p>\n\n<h3>9. Erreurs à éviter</h3>\n<div class=\"attention-box\">\n❌ Oublier de convertir les unités : cm² → m², ou utiliser les mm² et les N pour obtenir des MPa.<br>\n❌ Confondre force (en N) et contrainte (en Pa ou MPa).<br>\n❌ Confondre rigidité ($E$) et résistance ($R_e$, $R_m$).<br>\n❌ Écrire un coefficient de sécurité inférieur à $1$ : la pièce se déformerait de façon permanente.<br>\n❌ Calculer avec la force totale alors que la section n'est pas celle qui supporte réellement l'effort.\n</div>",
exercices:[
{niveau:"Facile",
 enonce:"<p>Un câble d'ascenseur soutient une cabine suspendue. Quel type d'effort principal ce câble subit-il ?</p>",
 aide:"Le câble est-il étiré, comprimé, courbé ou tordu par le poids de la cabine ?",
 correction:"<p><strong>De la traction.</strong> Le câble est étiré dans le sens de sa longueur par le poids de la cabine suspendue — exactement la définition de la traction donnée dans le cours.</p>"},
{niveau:"Moyen",
 enonce:"<p>Une pièce métallique de section $S = 2\\,cm^2$ subit une force de traction $F = 4000\\,N$. Calcule la contrainte $\\sigma$ subie par la pièce, en MPa.</p>",
 aide:"Utilise σ = F/S. Attention aux unités : convertis la section en m² avant de calculer (1 cm² = 10⁻⁴ m²), puis convertis le résultat en MPa (1 MPa = 10⁶ Pa) à la fin.",
 correction:"<p>$S = 2\\,cm^2 = 2\\times10^{-4}\\,m^2$</p><p>$\\sigma = \\dfrac{F}{S} = \\dfrac{4000}{2\\times10^{-4}} = 2\\times10^{7}\\,Pa = 20\\,MPa$</p>"},
{niveau:"Difficile",
 enonce:"<p>Deux poutres, A et B, sont fabriquées dans le même matériau et soumises exactement à la même force de traction. La poutre A a une section 2 fois plus grande que la poutre B. Laquelle des deux a le coefficient de sécurité le plus élevé, et pourquoi ? Justifie avec les formules du cours.</p>",
 aide:"Calcule d'abord comment la contrainte varie entre les deux poutres (même force, section différente), puis utilise la formule du coefficient de sécurité (qui dépend de la contrainte au dénominateur) pour en déduire lequel est le plus sûr.",
 correction:"<p>À force égale, $\\sigma = F/S$ : la poutre A (section 2 fois plus grande) subit une contrainte 2 fois <mark>plus faible</mark> que la poutre B ($\\sigma_A = \\sigma_B / 2$).</p><p>Le coefficient de sécurité $s = Re/\\sigma$ étant <strong>inversement proportionnel</strong> à la contrainte (même Re, car même matériau), une contrainte plus faible donne un coefficient de sécurité plus <mark>élevé</mark>. La poutre A, avec sa plus grande section, a donc un coefficient de sécurité deux fois plus élevé que la poutre B — elle est structurellement plus sûre, au prix d'une masse de matière plus importante (souvent un compromis à arbitrer en conception réelle : sécurité vs masse/coût).</p>"},
{niveau:"Facile",
 enonce:"<p>Indique l'effort principal subi par chaque pièce :<br>a) le pied d'une table qui supporte le plateau ;<br>b) un plongeoir sous le poids d'un nageur ;<br>c) la tige d'un tournevis qui visse ;<br>d) un rivet qui assemble deux tôles tirées en sens opposés.</p>",
 aide:"Pour chaque pièce, demande-toi : est-elle étirée, écrasée, courbée, tordue ou tranchée ?",
 correction:"<p>a) <strong>Compression</strong> (le pied est écrasé par la charge).</p><p>b) <strong>Flexion</strong> (le plongeoir se courbe sous une charge perpendiculaire à sa longueur).</p><p>c) <strong>Torsion</strong> (la tige est tordue autour de son axe).</p><p>d) <strong>Cisaillement</strong> (deux forces opposées et décalées tendent à trancher le rivet).</p>"},
{niveau:"Moyen",
 enonce:"<p>Une barre de longueur $L_0 = 1{,}5\\ \\text{m}$ est soumise à une contrainte de traction $\\sigma = 35\\ \\text{MPa}$. Calcule son allongement $\\Delta L$ si elle est en aluminium ($E = 70\\ \\text{GPa}$), puis si elle est en acier ($E = 200\\ \\text{GPa}$). Compare.</p>",
 aide:"ε = σ / E (convertis les MPa et GPa en Pa), puis ΔL = ε × L₀.",
 correction:"<p>Aluminium : $\\varepsilon = \\dfrac{35\\times 10^6}{70\\times 10^9} = 5\\times 10^{-4}$, donc $$\\begin{aligned} \\Delta L &= 5\\times 10^{-4}\\times 1{,}5 = 7{,}5\\times 10^{-4}\\ \\text{m} \\\\ &= 0{,}75\\ \\text{mm} \\,. \\end{aligned}$$</p><p>Acier : $\\varepsilon = \\dfrac{35\\times 10^6}{200\\times 10^9} = 1{,}75\\times 10^{-4}$, donc $$\\begin{aligned} \\Delta L &= 1{,}75\\times 10^{-4}\\times 1{,}5 \\approx 2{,}6\\times 10^{-4}\\ \\text{m} \\\\ &= 0{,}26\\ \\text{mm} \\,. \\end{aligned}$$</p><p>À contrainte égale, la barre en aluminium s'allonge environ $2{,}9$ fois plus ($200/70\\approx 2{,}86$) : l'acier est plus <strong>rigide</strong>.</p>"},
{niveau:"Moyen",
 enonce:"<p>Une pièce en acier de limite élastique $R_e = 235\\ \\text{MPa}$ subit une contrainte $\\sigma = 20\\ \\text{MPa}$. Calcule son coefficient de sécurité. Le dimensionnement impose $s\\geq 3$ : la pièce convient-elle ?</p>",
 aide:"s = Re / σ_max. Compare ensuite au minimum exigé.",
 correction:"<p>$s = \\dfrac{R_e}{\\sigma} = \\dfrac{235}{20} = 11{,}75$.</p><p>$11{,}75 \\geq 3$ : la pièce <strong>convient</strong>, avec une grande marge. Elle est même peut-être surdimensionnée : on pourrait réduire sa section pour gagner en masse et en coût (tant que $s$ reste $\\geq 3$).</p>"},
{niveau:"Difficile",
 enonce:"<p>Un tirant en acier S235 ($R_e = 235\\ \\text{MPa}$) doit supporter une traction de $47\\ \\text{kN}$ avec un coefficient de sécurité $s = 2{,}5$.<br>1) Calcule la contrainte admissible.<br>2) Calcule la section minimale en mm² puis en cm².<br>3) Le tirant est une barre ronde pleine : calcule son diamètre minimal, puis propose un diamètre commercial en mm (arrondi à l'entier supérieur).</p>",
 aide:"σ_adm = Re / s. S_min = F / σ_adm. Pour une barre ronde, S = π d² / 4, donc d = √(4 S / π).",
 correction:"<p>1) $\\sigma_{adm} = \\dfrac{235}{2{,}5} = 94\\ \\text{MPa}$.</p><p>2) $$\\begin{aligned} S_{min} &= \\dfrac{F}{\\sigma_{adm}} = \\dfrac{47\\,000}{94} = 500\\ \\text{mm}^2 \\\\ &= 5\\ \\text{cm}^2 \\,. \\end{aligned}$$</p><p>3) $$\\begin{aligned} S &= \\dfrac{\\pi d^2}{4} \\Rightarrow d = \\sqrt{\\dfrac{4\\times 500}{\\pi}} = \\sqrt{636{,}6} \\\\ &\\approx 25{,}2\\ \\text{mm} \\,. \\end{aligned}$$ On choisit au minimum un diamètre de <strong>26 mm</strong> (arrondi supérieur, pour rester du côté de la sécurité).</p>"}
],
flashcards:[
{q:"Les 5 efforts fondamentaux en structures",a:"Traction, compression, flexion, torsion, cisaillement."},
{q:"Traction vs compression",a:"Traction : la pièce est étirée/tirée. Compression : la pièce est écrasée/comprimée."},
{q:"Formule de la contrainte",a:"σ = F/S (Force en Newton / Section en m²), exprimée en Pascal (Pa) ou MPa."},
{q:"Différence force / contrainte",a:"La force (N) est l'action globale appliquée. La contrainte (Pa) rapporte cette force à la surface qui la supporte — une pièce plus large subit une contrainte plus faible à force égale."},
{q:"Limite élastique (Re)",a:"Seuil en dessous duquel un matériau retrouve sa forme initiale après déformation (élastique) ; au-delà, la déformation devient permanente (plastique) jusqu'à rupture."},
{q:"Coefficient de sécurité — formule et règle",a:"s = Re / σ_max, où σ_max est la contrainte maximale réellement subie. Toujours supérieur à 1 dans un dimensionnement réel, pour garder une marge face aux incertitudes (on en déduit σ_adm = Re / s)."},
{q:"Module d'Young (E)",a:"Caractérise la rigidité d'un matériau — plus il est élevé, moins le matériau se déforme sous une contrainte donnée. Différent de la résistance (un matériau peut être rigide mais cassant)."},
{q:"Pourquoi modéliser une structure réelle en poutre simplifiée avant de calculer",a:"Cette étape détermine si le calcul qui suit aura un sens — une mauvaise modélisation fausse tout le dimensionnement, même avec des calculs corrects ensuite."},
{q:"Astuce unités : obtenir des MPa directement",a:"1 MPa = 1 N/mm². Avec F en N et S en mm², on obtient σ directement en MPa."},
{q:"Zone élastique vs zone plastique",a:"Élastique : la pièce reprend sa forme quand on relâche. Plastique : au-delà de Re, la déformation est permanente."},
{q:"Re et Rm : différence",a:"Re : limite élastique (début des déformations permanentes). Rm : résistance à la rupture, toujours supérieure à Re."},
{q:"Limite élastique d'un acier S235",a:"Re ≈ 235 MPa."},
{q:"Loi de Hooke",a:"σ = E × ε, avec ε = ΔL/L₀ (allongement relatif, sans unité)."},
{q:"Modules d'Young : acier et aluminium",a:"Acier ≈ 200 GPa ; aluminium ≈ 70 GPa. Plus E est grand, plus le matériau est rigide."},
{q:"Condition de résistance",a:"σ_max ≤ σ_adm = Re / s, avec s > 1 choisi par le concepteur."},
{q:"Section minimale d'une pièce en traction",a:"S_min = F / σ_adm (avec σ_adm = Re / s). En N et mm², S_min est en mm²."},
{q:"Pourquoi les tubes et profilés en I résistent-ils bien à la flexion ?",a:"La matière est placée loin de l'axe neutre, là où elle travaille le plus : à masse égale, ils résistent mieux qu'une barre pleine."},
{q:"Rigidité et résistance : sont-elles liées ?",a:"Non, ce sont deux notions différentes : un matériau peut être rigide mais cassant, ou souple mais très résistant."},
{q:"Exemples de pièces en cisaillement",a:"Rivet, boulon, lame de ciseaux, goupille."},
{q:"Pourquoi le coefficient de sécurité augmente-t-il pour un ascenseur ?",a:"Parce qu'une défaillance serait très grave : on prend une marge plus grande face aux incertitudes (charges, usure, qualité du matériau)."}
]},

"Systèmes automatisés : capteurs, actionneurs & GRAFCET": {
cours:"<div class=\"attention-box\">Un système automatisé répète toujours la même logique : <strong>il observe, il décide, il agit</strong>. Ce chapitre t'apprend à nommer chaque élément (capteur, partie commande, pré-actionneur, actionneur), à choisir le bon type de signal, et à décrire le comportement avec un <mark>GRAFCET</mark>.</div>\n\n<h3>1. Du capteur à l'actionneur : le schéma d'un système automatisé</h3>\n<p>Tout système automatisé (portail, ascenseur, distributeur) s'organise en trois blocs :</p>\n<div class=\"formula-box\">\n<strong>Capteur</strong> (acquérir) → <strong>Partie commande</strong> / microcontrôleur (traiter) → <strong>Actionneur</strong> (agir)<br>\nEx. portail : cellule photoélectrique → carte électronique → moteur qui agit sur l'ouvrant.\n</div>\n<div class=\"retenir-box\">Ne confonds pas avec la <strong>chaîne d'information</strong> proprement dite (Acquérir → Traiter → Communiquer) : ici on décrit le système <em>entier</em>, y compris la partie qui agit. Entre la commande (qui ne délivre qu'un petit signal) et l'actionneur (qui demande de la puissance), on place souvent un <mark>pré-actionneur</mark> : relais, contacteur, variateur, distributeur pneumatique. Il <em>distribue</em> l'énergie selon l'ordre reçu.</div>\n\n<h3>2. Les capteurs : acquérir une information</h3>\n<ul>\n<li><strong>Capteur Tout Ou Rien (TOR)</strong> : 2 états seulement (0 ou 1). Ex : interrupteur de fin de course, cellule photoélectrique (obstacle / pas d'obstacle), bouton-poussoir.</li>\n<li><strong>Capteur analogique</strong> : renvoie une grandeur continue (une infinité de valeurs, souvent une tension). Ex : capteur de température, potentiomètre.</li>\n<li><strong>Capteur numérique</strong> : renvoie directement une valeur codée en binaire, exploitable sans conversion. Ex : capteur de distance à ultrasons avec sortie numérique.</li>\n</ul>\n\n<h3>3. Du signal analogique au numérique : le CAN</h3>\n<p>Un microcontrôleur ne traite que des nombres binaires. Un signal analogique doit donc passer par un <strong>CAN</strong> (Convertisseur Analogique-Numérique) qui l'échantillonne et le code sur $n$ bits.</p>\n<div class=\"formula-box\">Nombre de valeurs possibles : $N = 2^n$<br>\nQuantum (plus petit écart mesurable) : $q = \\dfrac{V_{ref}}{2^n}$ &nbsp;; plus $n$ est grand, plus la mesure est précise.</div>\n<p><strong>Exemple.</strong> CAN de $n = 10$ bits, $V_{ref} = 5\\ \\text{V}$ : $N = 2^{10} = 1\\,024$ valeurs, $q = \\dfrac{5}{1024}\\approx 4{,}9\\ \\text{mV}$. Une tension de $2{,}5\\ \\text{V}$ donne la valeur $\\dfrac{2{,}5}{5}\\times 1024 = 512$.</p>\n\n<h3>4. Les actionneurs : agir sur le réel</h3>\n<ul>\n<li><strong>Moteur électrique</strong> (DC, pas-à-pas…) : énergie électrique → mouvement de rotation.</li>\n<li><strong>Servomoteur</strong> : moteur dont on contrôle précisément l'<mark>angle</mark> (souvent entre $0^\\circ$ et $180^\\circ$), utilisé pour un positionnement exact. Un moteur DC classique, lui, tourne en continu.</li>\n<li><strong>Vérin</strong> (pneumatique ou hydraulique) : une pression d'air ou d'huile → mouvement <em>linéaire</em>.</li>\n</ul>\n\n<h3>5. Le GRAFCET : décrire le fonctionnement</h3>\n<p>Le <strong>GRAFCET</strong> (Graphe Fonctionnel de Commande Étape-Transition) est un langage graphique qui décrit, étape par étape, le comportement attendu d'un système automatisé.</p>\n<div class=\"formula-box\">\n<strong>Étape</strong> (rectangle numéroté) : un état stable, associé à des <strong>actions</strong>. L'<strong>étape initiale</strong> (double cadre) est celle où l'on démarre.<br>\n<strong>Transition</strong> (petit trait sur la liaison entre deux étapes) : associée à une <strong>réceptivité</strong>, la condition qui doit être vraie pour passer à l'étape suivante.<br>\n<strong>Règle d'évolution</strong> : on franchit une transition si l'étape précédente est active <mark>ET</mark> si la réceptivité est vraie.<br>\n<strong>Temporisation</strong> : la durée s'écrit dans la réceptivité, par exemple <em>t1/X2/10 s</em> = « 10 s après l'activation de l'étape 2 ».\n</div>\n<div class=\"retenir-box\">Un GRAFCET se lit comme une histoire : « tant que je suis dans cet état (étape), je fais telle action ; dès que telle condition devient vraie (réceptivité), je passe à l'état suivant. »</div>\n<p><strong>Plusieurs chemins.</strong> Une <em>divergence en OU</em> propose un <strong>choix</strong> entre plusieurs séquences (une seule est suivie, selon la réceptivité) ; une <em>divergence en ET</em> (double trait) lance <strong>plusieurs séquences en même temps</strong>.</p>\n\n<h3>Exemple : portail automatique</h3>\n<ol>\n<li><strong>Étape 0</strong> (initiale) : portail fermé, en attente. Action : aucune.</li>\n<li><strong>Transition</strong> : réceptivité = badge détecté.</li>\n<li><strong>Étape 1</strong> : ouverture. Action : moteur sens ouverture.</li>\n<li><strong>Transition</strong> : réceptivité = fin de course « ouvert » activé.</li>\n<li><strong>Étape 2</strong> : portail ouvert. Action : aucune. Réceptivité suivante : <em>t1/X2/10 s</em>.</li>\n<li><strong>Étape 3</strong> : fermeture. Action : moteur sens fermeture, puis retour à l'étape 0 quand le fin de course « fermé » est activé.</li>\n</ol>\n\n<h3>6. La sécurité dans un GRAFCET</h3>\n<p>Un vrai système ajoute une condition de sécurité : par exemple une cellule photoélectrique qui détecte un obstacle pendant la fermeture et provoque un arrêt ou une réouverture, indépendamment de la séquence normale. Dans un GRAFCET, on parle d'<strong>arrêt d'urgence</strong> ou de <strong>reprise</strong>.</p>\n\n<h3>7. Erreurs à éviter</h3>\n<div class=\"attention-box\">\n❌ Mettre une <strong>action dans la transition</strong> ou une <strong>condition dans l'étape</strong> : une étape contient des actions, une transition contient une réceptivité.<br>\n❌ Oublier la <strong>réceptivité</strong> entre deux étapes (on ne peut pas passer directement de l'une à l'autre).<br>\n❌ Relier un capteur analogique directement à un microcontrôleur sans conversion (CAN).<br>\n❌ Confondre un servomoteur (angle contrôlé) et un moteur DC (rotation continue).<br>\n❌ Oublier l'étape initiale.\n</div>",
exercices:[
{niveau:"Facile",
 enonce:"<p>Un interrupteur de fin de course ne renvoie que deux états possibles : \"appuyé\" ou \"relâché\". De quel type de capteur s'agit-il ?</p>",
 aide:"Combien de valeurs différentes ce capteur peut-il renvoyer ?",
 correction:"<p><strong>Un capteur Tout Ou Rien (TOR).</strong> Il ne renvoie que 2 états possibles (0 ou 1), exactement comme un interrupteur de fin de course — contrairement à un capteur analogique qui renverrait une infinité de valeurs continues (comme un angle précis ou une distance).</p>"},
{niveau:"Moyen",
 enonce:"<p>Dans le GRAFCET du portail automatique du cours, à quelle condition précise passe-t-on de l'Étape 1 (ouverture) à l'Étape 2 (portail ouvert, temporisation) ?</p>",
 aide:"Relis la règle d'évolution du GRAFCET : que faut-il pour franchir une transition ?",
 correction:"<p>On passe de l'Étape 1 à l'Étape 2 quand <strong>l'Étape 1 est active ET que sa réceptivité devient vraie</strong>, c'est-à-dire ici : le capteur de fin de course \"ouvert\" est activé. Tant que ce capteur n'a pas détecté que le portail est complètement ouvert, le système reste en Étape 1 (moteur en sens ouverture), même si un peu de temps s'est écoulé.</p>"},
{niveau:"Difficile",
 enonce:"<p>Un capteur de température analogique doit être exploité par un microcontrôleur pour afficher une valeur numérique sur un écran. Explique pourquoi on ne peut pas relier directement ce capteur au microcontrôleur, et quel composant intermédiaire est nécessaire.</p>",
 aide:"Relis l'encadré \"attention\" sur la différence entre grandeur analogique et grandeur numérique — qu'est-ce qu'un microcontrôleur sait traiter nativement ?",
 correction:"<p>Un capteur analogique renvoie une <mark>grandeur continue</mark> (une infinité de valeurs possibles, par exemple une tension variant progressivement avec la température), alors qu'un microcontrôleur ne sait traiter que des valeurs <strong>numériques</strong> (binaires, un nombre fini de valeurs codées en 0 et 1).</p><p>Il faut donc un <strong>CAN (Convertisseur Analogique-Numérique)</strong> entre le capteur et le microcontrôleur : ce composant échantillonne la grandeur continue et la traduit en une valeur numérique codée sur un certain nombre de bits, exploitable ensuite par le programme du microcontrôleur pour, par exemple, calculer et afficher une température.</p>"},
{niveau:"Facile",
 enonce:"<p>Classe chaque capteur en TOR, analogique ou numérique : a) un bouton-poussoir ; b) un potentiomètre qui mesure l'angle d'un volant ; c) un capteur de température qui délivre une tension proportionnelle à la température ; d) un capteur de distance à ultrasons à sortie numérique.</p>",
 aide:"Combien de valeurs le signal peut-il prendre ? 2 → TOR ; infinité → analogique ; déjà codé en binaire → numérique.",
 correction:"<p>a) <strong>TOR</strong> (appuyé / relâché).</p><p>b) <strong>Analogique</strong> (la tension varie continûment avec l'angle).</p><p>c) <strong>Analogique</strong> (tension continue proportionnelle à la température).</p><p>d) <strong>Numérique</strong> (la valeur est déjà codée en binaire).</p>"},
{niveau:"Moyen",
 enonce:"<p>Un microcontrôleur lit une tension avec un CAN de $10$ bits et une tension de référence de $5\\ \\text{V}$.<br>1) Combien de valeurs différentes le CAN peut-il fournir ?<br>2) Calcule le quantum.<br>3) Quelle valeur numérique obtient-on pour une tension de $2{,}5\\ \\text{V}$ ?<br>4) Avec un CAN de $12$ bits, que devient le quantum ?</p>",
 aide:"N = 2ⁿ ; q = Vref / 2ⁿ ; valeur = (U / Vref) × 2ⁿ.",
 correction:"<p>1) $N = 2^{10} = 1\\,024$ valeurs (de $0$ à $1\\,023$).</p><p>2) $q = \\dfrac{5}{1024}\\approx 0{,}0049\\ \\text{V} = 4{,}9\\ \\text{mV}$.</p><p>3) $\\dfrac{2{,}5}{5}\\times 1024 = 512$.</p><p>4) $q = \\dfrac{5}{2^{12}} = \\dfrac{5}{4096}\\approx 1{,}2\\ \\text{mV}$ : le quantum est environ 4 fois plus petit, la mesure est plus précise.</p>"},
{niveau:"Difficile",
 enonce:"<p>Un volet roulant est commandé par deux boutons ($m$ : monter, $d$ : descendre) et deux capteurs de fin de course ($h$ : volet en haut, $b$ : volet en bas). Au repos, le volet est arrêté. Un appui sur $m$ le fait monter jusqu'à $h$ ; un appui sur $d$ le fait descendre jusqu'à $b$.<br>1) Décris le GRAFCET sous forme de tableau (étapes, actions, transitions et réceptivités).<br>2) Pourquoi vaut-il mieux écrire la réceptivité de montée « $m$ ET NON $d$ » ?</p>",
 aide:"Étape 0 = arrêt (initiale). Deux séquences possibles à partir de 0 (divergence en OU) : une pour monter, une pour descendre. Chaque transition de retour utilise un capteur de fin de course.",
 correction:"<table class=\"formula-table\"><tr><th>Étape</th><th>Action</th><th>Transition vers l'étape suivante (réceptivité)</th></tr><tr><td>0 (initiale)</td><td>moteur à l'arrêt</td><td>vers 1 : $m\\cdot\\overline{d}$ ; vers 2 : $d\\cdot\\overline{m}$</td></tr><tr><td>1</td><td>moteur sens montée</td><td>vers 0 : $h$ (volet en haut)</td></tr><tr><td>2</td><td>moteur sens descente</td><td>vers 0 : $b$ (volet en bas)</td></tr></table><p>Il s'agit d'une <strong>divergence en OU</strong> depuis l'étape 0 : on choisit la montée ou la descente.</p><p>2) Si l'utilisateur appuie sur les deux boutons en même temps, les deux transitions pourraient être vraies simultanément : le système ne saurait pas quoi faire (et pourrait même commander le moteur dans les deux sens). En écrivant $m\\cdot\\overline{d}$ et $d\\cdot\\overline{m}$, les deux réceptivités sont <strong>exclusives</strong> : il n'y a jamais de conflit.</p>"}
],
flashcards:[
{q:"Système automatisé — schéma en 3 blocs",a:"Capteur (acquérir) → Partie commande / microcontrôleur (traiter) → Actionneur (agir), avec souvent un pré-actionneur entre les deux derniers. Ne pas confondre avec la chaîne d'information (Acquérir → Traiter → Communiquer)."},
{q:"Capteur TOR vs analogique vs numérique",a:"TOR : 2 états seulement (0/1). Analogique : grandeur continue, infinité de valeurs. Numérique : déjà codé en binaire, directement exploitable."},
{q:"CAN (Convertisseur Analogique-Numérique) — à quoi ça sert",a:"Traduit une grandeur analogique continue en valeur numérique binaire, pour qu'un microcontrôleur puisse la traiter."},
{q:"Servomoteur vs moteur DC classique",a:"Le servomoteur permet un positionnement angulaire précis et contrôlé. Le moteur DC classique tourne en continu sans contrôle fin de l'angle."},
{q:"GRAFCET — définition",a:"Langage graphique (Graphe Fonctionnel de Commande Étape-Transition) qui décrit étape par étape le comportement attendu d'un système automatisé."},
{q:"Étape vs Transition dans un GRAFCET",a:"Étape = état stable associé à des actions. Transition = condition (réceptivité) qui doit être vraie pour passer à l'étape suivante."},
{q:"Règle d'évolution du GRAFCET",a:"On ne franchit une transition que si l'étape précédente est active ET que sa réceptivité est vraie."},
{q:"Vérin — usage",a:"Actionneur qui transforme une pression (pneumatique ou hydraulique) en mouvement linéaire."},
{q:"Pré-actionneur : rôle",a:"Distribuer l'énergie à l'actionneur selon l'ordre de la commande (relais, contacteur, variateur, distributeur pneumatique)."},
{q:"Chaîne d'information vs schéma d'un système automatisé",a:"Chaîne d'information : Acquérir → Traiter → Communiquer. Schéma du système automatisé : Capteur → Partie commande → (pré-actionneur) → Actionneur."},
{q:"Nombre de valeurs d'un CAN sur n bits",a:"N = 2ⁿ. Ex : 10 bits → 1 024 valeurs."},
{q:"Quantum d'un CAN",a:"q = Vref / 2ⁿ : plus petit écart de tension mesurable. Ex : 5 V et 10 bits → 4,9 mV."},
{q:"Pourquoi augmenter le nombre de bits d'un CAN ?",a:"Pour réduire le quantum : la mesure est plus précise."},
{q:"Étape initiale dans un GRAFCET",a:"Étape où l'on démarre, représentée par un double cadre."},
{q:"Où écrit-on une temporisation dans un GRAFCET ?",a:"Dans la réceptivité de la transition. Ex : t1/X2/10 s = 10 secondes après l'activation de l'étape 2."},
{q:"Divergence en OU vs en ET (GRAFCET)",a:"OU : choix entre plusieurs séquences, une seule est suivie. ET (double trait) : plusieurs séquences se déroulent en même temps."},
{q:"Une étape contient quoi ? Une transition contient quoi ?",a:"Étape : des actions. Transition : une réceptivité (condition pour passer à l'étape suivante)."},
{q:"Exemples de capteurs TOR",a:"Interrupteur de fin de course, cellule photoélectrique, bouton-poussoir : 2 états seulement (0 ou 1)."},
{q:"Exemples de capteurs analogiques",a:"Capteur de température, potentiomètre : ils renvoient une grandeur continue, souvent une tension."}
]},

"Puissance & Énergie : unités, coûts et batteries": {
cours:"<div class=\"attention-box\">Ce chapitre répond à une seule question : <strong>combien d'énergie faut-il, pendant combien de temps, pour quelle puissance, et combien ça coûte ?</strong> Presque tous les exercices se résolvent avec <mark>E = P × t</mark> et des changements d'unités. Quand tu bloques : écris les unités, elles te disent quoi faire.</div>\n\n<h3>1. Puissance et énergie : ne pas confondre</h3>\n<ul>\n<li>La <strong>puissance P</strong> (en <strong>W</strong>) dit « à quelle vitesse » l'énergie est consommée ou produite. Une PS5 qui « consomme 240 W » demande 240 W <em>tant qu'elle fonctionne</em>.</li>\n<li>L'<strong>énergie E</strong> est la quantité totale utilisée pendant une durée. Elle s'exprime en <strong>J</strong>, <strong>Wh</strong>, <strong>kWh</strong> ou <strong>kcal</strong>.</li>\n</ul>\n<div class=\"formula-box\">\n<strong>E = P × t</strong><br>\n$J = W \\times s$  &nbsp;|&nbsp; $Wh = W \\times h$  &nbsp;|&nbsp; $kWh = kW \\times h$<br>\n<em>On choisit le couple d'unités qui correspond à la question (W et h pour des Wh ou des kWh).</em>\n</div>\n\n<h3>2. Convertir les unités d'énergie (diagramme J – Wh – kWh – kcal)</h3>\n<table class=\"formula-table\">\n<tr><th>De</th><th>Vers</th><th>Opération</th></tr>\n<tr><td>Wh</td><td>J</td><td>× 3600 (1 h = 3600 s)</td></tr>\n<tr><td>J</td><td>Wh</td><td>÷ 3600</td></tr>\n<tr><td>kWh</td><td>Wh</td><td>× 1000</td></tr>\n<tr><td>Wh</td><td>kWh</td><td>÷ 1000</td></tr>\n<tr><td>kWh</td><td>J</td><td>× 3 600 000 (3,6 × 10<sup>6</sup>)</td></tr>\n<tr><td>kcal</td><td>J</td><td>× 4182</td></tr>\n<tr><td>J</td><td>kcal</td><td>÷ 4182</td></tr>\n<tr><td>kcal</td><td>Wh</td><td>× 4182 ÷ 3600 ≈ × 1,162</td></tr>\n<tr><td>Wh</td><td>kcal</td><td>× 3600 ÷ 4182 ≈ × 0,861</td></tr>\n<tr><td>kWh</td><td>kcal</td><td>× 860,8 environ</td></tr>\n</table>\n<div class=\"retenir-box\"><strong>Astuce :</strong> passe toujours par le <mark>joule</mark> quand tu hésites : Wh → J (× 3600), J → kcal (÷ 4182).</div>\n\n<h3>3. Calculer un coût</h3>\n<div class=\"formula-box\"><strong>Prix = E × tarif</strong> avec E en <strong>kWh</strong> et le tarif en <strong>€/kWh</strong>.<br>\nSi tu as des Wh, divise par 1000 d'abord.</div>\n<p><em>Durée totale :</em> on additionne chaque période (semaine scolaire + week-end + vacances…) <strong>avant</strong> de multiplier par la puissance.</p>\n\n<h3>4. Électricité : P = U × I, capacité et batteries</h3>\n<div class=\"formula-box\">\n<strong>P = U × I</strong> &nbsp; (W = V × A)<br>\n<strong>C = I × t</strong> &nbsp; (capacité en Ah ou mAh)<br>\n<strong>E = U × C</strong> &nbsp; (Wh = V × Ah)<br>\n<strong>t = E ÷ P</strong> &nbsp; (temps de charge ou d'autonomie)\n</div>\n<p>Une capacité en <strong>mAh</strong> se convertit en <strong>Ah</strong> (÷ 1000) avant de la multiplier par la tension : 18 000 mAh = 18 Ah.</p>\n<p>Quand le téléphone est utilisé pendant la charge, la puissance qui <strong>reste pour la batterie</strong> est <mark>P<sub>charge</sub> − P<sub>appareil</sub></mark>.</p>\n\n<h3>5. Part d'énergie et pourcentage</h3>\n<p>Pour savoir quelle part d'une énergie est transformée : <strong>pourcentage = (énergie utile ÷ énergie totale) × 100</strong>, avec les <u>deux énergies dans la même unité</u> (ici en Wh pour la chaleur humaine, puis un % du total pour le cerveau).</p>\n\n<div class=\"attention-box\"><strong>Erreurs fréquentes</strong><br>\n❌ Écrire « W » pour une énergie (une énergie est en Wh, J ou kWh).<br>\n❌ Oublier de convertir mAh → Ah ou Wh → kWh avant de calculer.<br>\n❌ Additionner des durées en heures et en jours sans tout ramener à la même unité (et ne pas compter toutes les semaines).<br>\n❌ Mélanger la puissance du chargeur et celle de l'appareil : ce qui charge la batterie, c'est la <em>différence</em>.<br>\n❌ Écrire seulement le résultat : écris la formule, les unités et l'application numérique.</div>",
exercices:[
{niveau:"Facile",
 enonce:"<p><strong>Q1.</strong> Complète les relations : (a) E = P × t, avec les unités possibles ; (b) Prix = E × tarif ; (c) P = U × I ; (d) C = I × t. Puis donne les opérations du diagramme J – Wh – kWh – kcal.</p>",
 aide:"Pense à « quelle unité de temps ? » : seconde → joule, heure → Wh ou kWh.",
 correction:"<p><strong>(a)</strong> E = P × t : J = W × s ; Wh = W × h ; kWh = kW × h.</p><p><strong>(b)</strong> Prix (€) = E (kWh) × tarif (€/kWh).</p><p><strong>(c)</strong> P (W) = U (V) × I (A).</p><p><strong>(d)</strong> C (Ah ou mAh) = I (A ou mA) × t (h), puis E (Wh) = U (V) × C (Ah).</p><p><strong>Diagramme :</strong> J → Wh : ÷ 3600 ; Wh → J : × 3600 ; Wh → kWh : ÷ 1000 ; kWh → Wh : × 1000 ; kcal → J : × 4182 ; J → kcal : ÷ 4182 ; kWh → kcal : × 860,8 ; kcal → kWh : ÷ 860,8 ; Wh → kcal : × 0,861 ; kcal → Wh : × 1,162 ; kWh → J : × 3,6 × 10<sup>6</sup>.</p>"},
{niveau:"Moyen",
 enonce:"<p><strong>Q2.</strong> Une PS5 Pro consomme 240 W. L'électricité coûte 0,2001 €/kWh. Un élève joue en moyenne 2 h par jour en semaine et 6 h par jour le week-end. Pendant les vacances scolaires, il joue autant que pendant les week-ends. Calcule le coût d'utilisation de la console par an.</p>",
 aide:"Une année = 52 semaines : 36 semaines scolaires + 16 semaines de vacances. Calcule d'abord le nombre d'heures.",
 correction:"<p><strong>Heures par semaine scolaire :</strong> 2 h × 5 + 6 h × 2 = 10 + 12 = <strong>22 h</strong> → 36 × 22 = <strong>792 h</strong>.</p><p><strong>Vacances :</strong> 7 jours × 6 h = 42 h par semaine → 16 × 42 = <strong>672 h</strong>.</p><p><strong>Total :</strong> t = 792 + 672 = <strong>1464 h</strong>.</p><p><strong>Énergie :</strong> E = P × t = 0,240 kW × 1464 h = <strong>351,36 kWh</strong>.</p><p><strong>Prix :</strong> 351,36 × 0,2001 ≈ <strong>70,3 €</strong> par an.</p><p><em>Vérification de ta copie :</em> la méthode est la bonne, mais la somme des heures donne 1464 h et non 1422 h (d'où 68,3 € au lieu de 70,3 €). Refais l'addition 792 + 672.</p>"},
{niveau:"Facile",
 enonce:"<p><strong>Q3.</strong> Une batterie externe 5 V a une capacité de 18 000 mAh. Calcule son énergie en Wh puis en joules, puis le temps de charge complète avec un chargeur de 40 W.</p>",
 aide:"Convertis d'abord 18 000 mAh en Ah.",
 correction:"<p>C = 18 000 mAh = 18 Ah.</p><p><strong>E = U × C = 5 × 18 = 90 Wh.</strong></p><p>En joules : 90 × 3600 = <strong>324 000 J = 3,24 × 10<sup>5</sup> J</strong>.</p><p>Temps : t = E ÷ P = 90 ÷ 40 = <strong>2,25 h</strong> soit 2 h 15 min.</p>"},
{niveau:"Facile",
 enonce:"<p><strong>Q3b.</strong> Calcule la puissance utile minimale d'un panneau solaire pour recharger la batterie précédente (90 Wh) en moins de 6 h (rendements négligés).</p>",
 aide:"P = E ÷ t.",
 correction:"<p>P = E ÷ t = 90 ÷ 6 = <strong>15 W</strong> (attention : une puissance s'écrit en <strong>W</strong>, pas en « Wh »).</p>"},
{niveau:"Moyen",
 enonce:"<p><strong>Q4 — Chaleur humaine.</strong> Une personne émet en permanence 50 W de chaleur corporelle. On préconise un apport journalier de 2400 kcal pour un adolescent de 16 ans. Calcule le pourcentage d'énergie absorbée qui est transformée en chaleur.</p>",
 aide:"Mets les deux énergies dans la même unité (Wh) sur 24 h.",
 correction:"<p>Énergie absorbée : 2400 × 4182 = 10 036 800 J, puis ÷ 3600 = <strong>2788 Wh</strong> (une énergie, donc en Wh et non en W).</p><p>Chaleur émise : E = P × t = 50 × 24 = <strong>1200 Wh</strong>.</p><p>Pourcentage : 1200 ÷ 2788 × 100 ≈ <strong>43 %</strong>.</p>"},
{niveau:"Moyen",
 enonce:"<p><strong>Q5 — Puissance de calcul.</strong> Le cerveau consomme en moyenne 20 % de l'énergie chez les humains. En utilisant la question précédente, calcule la puissance absorbée par un cerveau humain.</p>",
 aide:"Calcule l'énergie du cerveau sur la journée puis divise par 24 h.",
 correction:"<p>Énergie du cerveau : 2788 × 0,20 = <strong>557,6 Wh</strong> par jour.</p><p>Puissance moyenne : P = E ÷ t = 557,6 ÷ 24 ≈ <strong>23,2 W</strong> (environ une ampoule LED).</p>"},
{niveau:"Difficile",
 enonce:"<p><strong>Q6a.</strong> Un smartphone à 10 % met 45 min pour passer de 10 % à 90 % (batterie de 4800 mAh, tension 5 V, téléphone non utilisé). Calcule la puissance du chargeur lors de la charge.</p>",
 aide:"La charge de 10 % à 90 % représente 80 % de la capacité.",
 correction:"<p>Capacité chargée : 4800 × 0,8 = 3840 mAh = 3,84 Ah.</p><p>Énergie : E = U × C = 5 × 3,84 = <strong>19,2 Wh</strong>.</p><p>Durée : 45 min = 0,75 h.</p><p><strong>P = E ÷ t = 19,2 ÷ 0,75 = 25,6 W.</strong></p>"},
{niveau:"Difficile",
 enonce:"<p><strong>Q6b.</strong> En utilisation, le smartphone absorbe 15 W. Calcule le temps nécessaire pour charger de 10 % à 90 % dans ces conditions.</p>",
 aide:"Seule la différence entre la puissance du chargeur et celle de l'appareil charge la batterie.",
 correction:"<p>Puissance disponible pour la batterie : 25,6 − 15 = <strong>10,6 W</strong>.</p><p>t = E ÷ P = 19,2 ÷ 10,6 ≈ <strong>1,81 h ≈ 1 h 49 min</strong>.</p>"},
{niveau:"Difficile",
 enonce:"<p><strong>Q6c.</strong> Le téléphone reste branché pendant 2 h de révision (même puissance que précédemment). Calcule le pourcentage de batterie obtenu (on suppose une charge constante).</p>",
 aide:"Capacité totale : 5 V × 4,8 Ah = 24 Wh. Au départ : 10 % de 24 Wh.",
 correction:"<p>Énergie de départ : 10 % × 24 = 2,4 Wh.</p><p>Énergie ajoutée en 2 h : 10,6 × 2 = 21,2 Wh.</p><p>Total : 2,4 + 21,2 = 23,6 Wh → 23,6 ÷ 24 ≈ <strong>98 %</strong>.</p><p><em>Remarque :</em> en vrai, la charge ralentit après 90 %, donc le résultat réel serait un peu plus bas. Vérifie auprès de ton professeur l'hypothèse attendue (branché ou non).</p>"}
],
flashcards:[
{q:"Relation entre énergie, puissance et temps",a:"E = P × t (J = W × s ; Wh = W × h ; kWh = kW × h)."},
{q:"Wh → J",a:"× 3600 (1 h = 3600 s). Donc 1 Wh = 3600 J."},
{q:"kWh → Wh",a:"× 1000 (1 kWh = 1000 Wh = 3,6 × 10^6 J)."},
{q:"kcal → J",a:"× 4182 (valeur utilisée en cours). Inverse : J → kcal = ÷ 4182."},
{q:"Calculer un coût d'électricité",a:"Prix (€) = E (kWh) × tarif (€/kWh). Convertir les Wh en kWh avant."},
{q:"Formule de la puissance électrique",a:"P = U × I (W = V × A)."},
{q:"Capacité d'une batterie",a:"C = I × t en Ah (ou mAh). Convertir mAh → Ah (÷ 1000) avant de calculer."},
{q:"Énergie d'une batterie",a:"E = U × C (Wh = V × Ah). Ex : 5 V × 18 Ah = 90 Wh."},
{q:"Temps de charge",a:"t = E ÷ P (énergie à fournir en Wh ÷ puissance en W)."},
{q:"Charger un téléphone qu'on utilise",a:"Puissance qui charge = P chargeur − P appareil."},
{q:"W ou Wh ?",a:"W = puissance (instantané). Wh, kWh, J = énergie (quantité). Une énergie ne s'écrit jamais en W."},
{q:"Pourcentage d'énergie transformée",a:"(énergie utile ÷ énergie totale) × 100, les deux dans la même unité."},
{q:"Pourquoi passer par le joule ?",a:"C'est l'unité de base : Wh → J (× 3600), puis J → kcal (÷ 4182), ce qui évite les erreurs de conversion."}
]},



"Fiche révision TP : énergie d'un bâtiment, mesures & moteur": {
cours:"<div class=\"attention-box\">Les TP ne sont pas gardés, alors voici l'essentiel des <strong>3 TP</strong> à retenir pour l'évaluation d'I2D : <strong>(1)</strong> la synthèse « Diminuer la consommation énergétique d'un bâtiment », <strong>(2)</strong> la gestion de l'électricité (mesures + estimation de la consommation de la salle d'I2D), <strong>(3)</strong> le démarrage direct d'un moteur asynchrone. Pour chacun : la <mark>méthode</mark> d'abord, les <mark>résultats</mark> ensuite.</div>\n\n<h3>1. Synthèse énergie : le bilan du lycée (2013-2016)</h3>\n<div class=\"formula-box\">\n<strong>Consommation moyenne</strong> = (somme des 4 années) ÷ 4<br>\n<strong>Prix unitaire</strong> = coût ÷ quantité → en <strong>€/m³</strong> (eau) ou <strong>€/kWh</strong> (gaz, électricité)<br>\n<strong>Part en %</strong> = (valeur de l'énergie ÷ total) × 100<br>\n<strong>Variation en %</strong> = (valeur finale − valeur de départ) ÷ valeur de départ × 100\n</div>\n<table class=\"formula-table\">\n<tr><th>Énergie</th><th>Conso. moyenne</th><th>Coût moyen / an</th><th>Prix unitaire</th></tr>\n<tr><td>Eau</td><td>6 857 m³</td><td>≈ 20 706 €</td><td>≈ 3,02 €/m³</td></tr>\n<tr><td>Gaz</td><td>1 241 268 kWh</td><td>≈ 69 057 €</td><td>≈ 0,056 €/kWh</td></tr>\n<tr><td>Électricité</td><td>≈ 517 900 kWh</td><td>≈ 63 180 €</td><td>≈ 0,12 €/kWh</td></tr>\n</table>\n<p><strong>Conclusions à savoir dire (répartition, variation, quantité, coût) :</strong></p>\n<ul>\n<li><strong>Quantité</strong> : le gaz représente environ <mark>70 %</mark> des kWh consommés (électricité ≈ 30 %).</li>\n<li><strong>Coût</strong> : mais le gaz ne pèse que ≈ <mark>52 %</mark> du coût (électricité ≈ 48 %) : les deux coûts sont presque égaux, car le kWh de gaz coûte environ <strong>2 fois moins cher</strong> que le kWh d'électricité.</li>\n<li><strong>Eau</strong> : pic en <strong>2013</strong> (8 873 m³, environ +43 % par rapport aux autres années) → <mark>fuite probable</mark> ; ensuite la consommation est stable (≈ 6 000 à 6 400 m³).</li>\n<li><strong>Gaz</strong> : consommé surtout en <strong>hiver</strong> (chauffage), courbe en « U » sur l'année ; il baisse de 2013 à 2016 (≈ −6 % en kWh, ≈ −25 % en €).</li>\n<li><strong>Électricité</strong> : consommation assez stable (≈ 500 000 à 535 000 kWh), légère baisse en 2016.</li>\n</ul>\n<div class=\"retenir-box\"><strong>Objectif du TP : ≥ 10 % de gain énergétique.</strong> Gaz + électricité ≈ 132 000 € par an, donc 10 % ≈ <strong>13 000 € par an</strong> à économiser.</div>\n<table class=\"formula-table\">\n<tr><th>Énergie</th><th>Solutions possibles</th></tr>\n<tr><td>Gaz (chauffage)</td><td>Isolation des murs/toiture, remplacement des fenêtres (double vitrage), régulation et programmation du chauffage, baisser la consigne (≈ −7 % par °C en moins)</td></tr>\n<tr><td>Électricité</td><td>Éclairage LED + détecteurs de présence, extinction centralisée des veilles, panneaux solaires photovoltaïques</td></tr>\n<tr><td>Eau</td><td>Compteur intelligent (détecte les fuites), robinets temporisés, récupération d'eau de pluie</td></tr>\n</table>\n\n<h3>2. Gestion de l'électricité : énergie, mesures, coûts</h3>\n<div class=\"formula-box\">\n<strong>E = P × t</strong> &nbsp; (E en Wh, P en W, t en h) ; avec P en kW → E en <strong>kWh</strong><br>\n<strong>Coût (€)</strong> = énergie (kWh) × prix (€/kWh)\n</div>\n<p>Pour mesurer l'énergie consommée : un <strong>compteur d'énergie</strong>, <em>ou</em> mesurer la <strong>puissance</strong> de l'appareil et sa <strong>durée de fonctionnement</strong>, puis faire E = P × t.</p>\n<table class=\"formula-table\">\n<tr><th>Grandeur</th><th>Appareil</th><th>Branchement</th></tr>\n<tr><td>Tension U</td><td>Voltmètre (bornes V et COM)</td><td>En <strong>dérivation</strong> (parallèle), aux bornes du dipôle</td></tr>\n<tr><td>Courant I</td><td>Ampèremètre (bornes A et COM)</td><td>En <strong>série</strong> dans la maille (on ouvre le circuit)</td></tr>\n<tr><td>Courant sans ouvrir le circuit</td><td>Pince ampèremétrique</td><td>Autour du fil, sans le couper</td></tr>\n<tr><td>Puissance P</td><td>Wattmètre / pince wattmétrique</td><td>Tension en dérivation + courant en série</td></tr>\n</table>\n<p>Fléchage : <strong>récepteur</strong> → tension et courant en sens <em>opposés</em> ; <strong>générateur</strong> → même sens.</p>\n\n<h4>Estimation annuelle de la salle d'I2D (36 semaines, électricité 0,11 €/kWh, gaz 0,05 €/kWh)</h4>\n<table class=\"formula-table\">\n<tr><th>Poste</th><th>Calcul</th><th>Coût (part)</th></tr>\n<tr><td>Éclairage</td><td>P = 22×58 + 22×36 = 2 068 W<br>t = 5×6×36 = 1 080 h<br>E = 2,068 × 1 080 = <strong>2 233 kWh</strong></td><td>245,68 €<br>(21 %)</td></tr>\n<tr><td>Ordinateurs</td><td>P = 13 × 95 = 1 235 W<br>t = 0,5×5×6×36 = 540 h<br>E = 1,235 × 540 = <strong>666,9 kWh</strong></td><td>73,36 €<br>(6 %)</td></tr>\n<tr><td>Chauffage (gaz)</td><td>P = 32 600 W<br>t = 4 × 120 = 480 h<br>E = 32,6 × 480 = <strong>15 648 kWh</strong></td><td>782,40 €<br>(66 %)</td></tr>\n<tr><td>Air comprimé</td><td>P = 20 000×0,05×0,7 = 700 W<br>t = 36×5×6 = 1 080 h<br>E = 0,7 × 1 080 = <strong>756 kWh</strong></td><td>83,16 €<br>(7 %)</td></tr>\n<tr><td><strong>Total</strong></td><td></td><td><strong>≈ 1 185 €</strong></td></tr>\n</table>\n<div class=\"retenir-box\"><strong>Conclusion :</strong> le <mark>chauffage</mark> pèse les 2/3 du coût (66 %) : c'est le poste prioritaire pour économiser, devant l'éclairage (21 %).</div>\n\n<h4>Exercice type : les écrans en veille</h4>\n<div class=\"formula-box\">\nPuissance en veille = 390 × 1,5 + 60 × 7 = 585 + 420 = <strong>1 005 W = 1,005 kW</strong><br>\nHeures de veille par an = 365 × 24 − (36 × 5 × 8) = 8 760 − 1 440 = <strong>7 320 h</strong><br>\nÉnergie inutile = 1,005 × 7 320 ≈ <strong>7 357 kWh</strong> → dépense inutile = 7 357 × 0,14 ≈ <strong>1 030 € par an</strong>\n</div>\n\n<h3>3. Démarrage direct, 1 sens, d'un moteur asynchrone (alimentation 3~ 400 V, 50 Hz)</h3>\n<table class=\"formula-table\">\n<tr><th>Repère</th><th>Nom</th><th>Fonction</th></tr>\n<tr><td>Q1</td><td>Sectionneur</td><td>Couper / isoler l'alimentation</td></tr>\n<tr><td>F0</td><td>Fusibles</td><td>Protéger contre les <strong>courts-circuits</strong></td></tr>\n<tr><td>KM1</td><td>Contacteur</td><td>Commuter : alimente ou coupe le moteur (sa bobine A1-A2 le commande)</td></tr>\n<tr><td>F1</td><td>Relais thermique</td><td>Protéger le moteur contre les <strong>surcharges</strong></td></tr>\n<tr><td>M1</td><td>Moteur asynchrone triphasé</td><td>Convertir l'énergie électrique en énergie mécanique</td></tr>\n<tr><td>T1</td><td>Transformateur</td><td>Abaisser la tension (400 V → 24 V) pour la commande</td></tr>\n<tr><td>S2</td><td>Bouton poussoir « marche » (contact NO)</td><td>Démarrer le moteur</td></tr>\n<tr><td>S1</td><td>Bouton poussoir « arrêt » (contact NF)</td><td>Arrêter le moteur</td></tr>\n<tr><td>H1</td><td>Lampe de signalisation</td><td>Indiquer que le moteur fonctionne</td></tr>\n</table>\n<p><strong>Partie puissance</strong> (400 V) : sectionneur Q1, fusibles, contacts de puissance de KM1, relais thermique F1, moteur M1. <strong>Partie commande</strong> (24 V) : transformateur T1, S1, S2, bobine de KM1, contact du relais thermique, lampe H1.</p>\n<div class=\"retenir-box\"><strong>Fonctionnement :</strong> appui sur <strong>S2</strong> → la bobine de KM1 est alimentée → ses contacts de puissance se ferment → le moteur tourne. Le contact <strong>NO 13/14 de KM1</strong>, monté en parallèle de S2, est le contact d'<mark>auto-maintien</mark> : il garde la bobine alimentée quand on relâche S2. Appui sur <strong>S1</strong> (ou déclenchement de F1) → la bobine n'est plus alimentée → KM1 retombe → le moteur s'arrête. <strong>H1</strong> s'allume en passant par un contact NO de KM1 : elle indique que le moteur est en marche.</div>\n",
exercices:[
{niveau:"Facile",
 enonce:"<p>D'après le relevé du lycée, l'eau consommée de 2013 à 2016 est de 8 873, 6 395, 6 131 et 6 029 m³, pour un coût de 25 904,85 €, 19 487,47 €, 18 793,49 € et 18 637,43 €. Calcule la consommation moyenne, le coût moyen et le prix du m³.</p>",
 aide:"Moyenne = somme ÷ 4. Prix = coût moyen ÷ consommation moyenne.",
 correction:"<p>Consommation moyenne = (8 873 + 6 395 + 6 131 + 6 029) ÷ 4 = 27 428 ÷ 4 = <strong>6 857 m³</strong>.</p><p>Coût moyen = 82 823,24 ÷ 4 ≈ <strong>20 705,81 €</strong>.</p><p>Prix du m³ = 20 705,81 ÷ 6 857 ≈ <strong>3,02 €/m³</strong>.</p>"},
{niveau:"Facile",
 enonce:"<p>Associe chaque repère à son nom et à sa fonction : Q1, F0, KM1, F1, M1, T1, S1, S2, H1.</p>",
 aide:"Pense aux deux protections (court-circuit / surcharge) et aux deux boutons (marche / arrêt).",
 correction:"<p><strong>Q1</strong> : sectionneur (couper l'alimentation). <strong>F0</strong> : fusibles (courts-circuits). <strong>KM1</strong> : contacteur (commuter le moteur). <strong>F1</strong> : relais thermique (surcharges). <strong>M1</strong> : moteur asynchrone (énergie électrique → mécanique). <strong>T1</strong> : transformateur (400 V → 24 V). <strong>S1</strong> : bouton arrêt (NF). <strong>S2</strong> : bouton marche (NO). <strong>H1</strong> : lampe de signalisation.</p>"},
{niveau:"Facile",
 enonce:"<p>Pour mesurer la tension aux bornes d'une lampe et le courant qui la traverse, comment branches-tu le voltmètre et l'ampèremètre ? Quel appareil permet de mesurer le courant sans ouvrir le circuit ?</p>",
 aide:"Série ou dérivation ?",
 correction:"<p><strong>Voltmètre en dérivation</strong> aux bornes de la lampe (bornes V et COM). <strong>Ampèremètre en série</strong> dans la maille (bornes A et COM). Pour mesurer sans ouvrir le circuit : la <strong>pince ampèremétrique</strong>.</p>"},
{niveau:"Moyen",
 enonce:"<p>Dans la salle d'I2D, l'éclairage a une puissance de 22 × 58 + 22 × 36 W et fonctionne 5 jours par semaine, 6 h par jour, pendant 36 semaines. Calcule la puissance, la durée annuelle, l'énergie et le coût (électricité à 0,11 €/kWh).</p>",
 aide:"Convertis la puissance en kW avant de multiplier par les heures.",
 correction:"<p>Puissance = 1 276 + 792 = <strong>2 068 W</strong> = 2,068 kW.</p><p>Durée = 5 × 6 × 36 = <strong>1 080 h</strong>.</p><p>Énergie = 2,068 × 1 080 ≈ <strong>2 233 kWh</strong>.</p><p>Coût = 2 233,44 × 0,11 ≈ <strong>245,68 €</strong>.</p>"},
{niveau:"Moyen",
 enonce:"<p>Les coûts annuels de la salle d'I2D sont : éclairage 245,68 €, ordinateurs 73,36 €, chauffage 782,40 €, air comprimé 83,16 €. Calcule le total et la part de chaque poste. Quelle conclusion en tires-tu ?</p>",
 aide:"Part = coût du poste ÷ total × 100.",
 correction:"<p>Total = <strong>1 184,60 €</strong>.</p><p>Éclairage ≈ <strong>21 %</strong>, ordinateurs ≈ <strong>6 %</strong>, chauffage ≈ <strong>66 %</strong>, air comprimé ≈ <strong>7 %</strong>.</p><p>Le chauffage représente les deux tiers du coût : c'est là qu'il faut agir en priorité.</p>"},
{niveau:"Moyen",
 enonce:"<p>Explique le fonctionnement du démarrage direct, 1 sens : que se passe-t-il quand on appuie sur S2, quand on le relâche, puis quand on appuie sur S1 ? À quoi sert le contact NO 13/14 de KM1 ?</p>",
 aide:"Suis le courant dans la bobine de KM1. Qui la garde alimentée quand S2 est relâché ?",
 correction:"<p>Appui sur <strong>S2</strong> : la bobine de KM1 est alimentée, les contacts de puissance se ferment, le moteur tourne.</p><p>S2 relâché : le contact <strong>13/14 de KM1</strong> (en parallèle de S2) garde la bobine alimentée : c'est l'<strong>auto-maintien</strong>.</p><p>Appui sur <strong>S1</strong> : la bobine n'est plus alimentée, KM1 retombe, le moteur s'arrête.</p>"},
{niveau:"Moyen",
 enonce:"<p>La consommation d'eau passe de 8 873 m³ (2013) à 6 029 m³ (2016). Calcule la variation en pourcentage et propose une explication pour 2013.</p>",
 aide:"(valeur finale − valeur de départ) ÷ valeur de départ × 100.",
 correction:"<p>Variation = (6 029 − 8 873) ÷ 8 873 ≈ −0,32, soit <strong>environ −32 %</strong>.</p><p>2013 est nettement au-dessus des autres années (≈ +43 %) : une <strong>fuite</strong> est probable, réparée ensuite.</p>"},
{niveau:"Difficile",
 enonce:"<p>450 écrans sont en veille : 390 consomment 1,5 W et 60 consomment 7 W. Ils sont utilisés 8 h par jour, 5 jours par semaine, pendant 36 semaines, et jamais éteints. Calcule la consommation inutile par an en kWh, puis la dépense inutile (0,14 €/kWh).</p>",
 aide:"Puissance totale en veille, puis nombre d'heures de veille sur 365 jours (8 760 h) moins les heures d'utilisation.",
 correction:"<p>Puissance en veille = 390 × 1,5 + 60 × 7 = 585 + 420 = <strong>1 005 W</strong> = 1,005 kW.</p><p>Heures d'utilisation = 36 × 5 × 8 = 1 440 h, donc veille = 8 760 − 1 440 = <strong>7 320 h</strong>.</p><p>Énergie = 1,005 × 7 320 ≈ <strong>7 357 kWh</strong>.</p><p>Dépense = 7 357 × 0,14 ≈ <strong>1 030 € par an</strong>.</p>"},
{niveau:"Difficile",
 enonce:"<p>Dans la salle d'I2D, une isolation réduirait de 20 % la consommation de chauffage (782,40 € par an). Quelle économie cela représente-t-il, et en pourcentage du coût total (1 184,60 €) ? L'objectif de 10 % est-il atteint ?</p>",
 aide:"Économie = 20 % de 782,40 €. Puis compare au total.",
 correction:"<p>Économie = 0,20 × 782,40 ≈ <strong>156,48 € par an</strong>.</p><p>En pourcentage du total : 156,48 ÷ 1 184,60 ≈ <strong>13,2 %</strong>.</p><p>13,2 % est supérieur à 10 % : <strong>l'objectif est atteint</strong>, avec une seule action sur le poste le plus coûteux.</p>"},
{niveau:"Difficile",
 enonce:"<p>Sur le lycée, le gaz représente environ 70 % des kWh mais environ 52 % du coût de l'énergie. Explique cet écart avec les prix unitaires (gaz ≈ 0,056 €/kWh, électricité ≈ 0,12 €/kWh).</p>",
 aide:"Compare les deux prix du kWh.",
 correction:"<p>Le kWh de gaz (≈ 0,056 €) coûte environ <strong>2,2 fois moins cher</strong> que celui d'électricité (≈ 0,12 €). Le gaz pèse donc plus lourd en <strong>quantité</strong> (≈ 70 %) qu'en <strong>coût</strong> (≈ 52 %), et les deux coûts annuels (≈ 69 000 € et ≈ 63 000 €) sont proches.</p>"}
],
flashcards:[
{q:"Comment calcule-t-on une consommation moyenne sur 4 ans ?",a:"Somme des 4 années ÷ 4."},
{q:"Comment calcule-t-on un prix unitaire ?",a:"Coût ÷ quantité : en €/m³ pour l'eau, en €/kWh pour le gaz et l'électricité."},
{q:"Prix unitaires moyens du lycée (2013-2016) ?",a:"Eau ≈ 3,02 €/m³ ; gaz ≈ 0,056 €/kWh ; électricité ≈ 0,12 €/kWh."},
{q:"Gaz ≈ 70 % des kWh mais seulement ≈ 52 % du coût : pourquoi ?",a:"Parce que le kWh de gaz coûte environ 2 fois moins cher que le kWh d'électricité."},
{q:"Que montre le pic d'eau de 2013 (8 873 m³) ?",a:"Environ +43 % par rapport aux autres années : une fuite probable ; ensuite la consommation redevient stable."},
{q:"Quand consomme-t-on surtout du gaz ?",a:"En hiver (chauffage) : la courbe annuelle a une forme de « U »."},
{q:"Formule d'une variation en % ?",a:"(valeur finale − valeur de départ) ÷ valeur de départ × 100."},
{q:"Objectif du TP et ordre de grandeur ?",a:"Gagner au moins 10 % : sur ≈ 132 000 € de gaz + électricité par an, soit ≈ 13 000 € à économiser."},
{q:"Solutions pour réduire le gaz ?",a:"Isolation, double vitrage, régulation/programmation du chauffage, baisser la consigne."},
{q:"Solutions pour réduire l'électricité ?",a:"LED + détecteurs de présence, extinction centralisée des veilles, panneaux solaires."},
{q:"Solutions pour réduire l'eau ?",a:"Compteur intelligent (fuites), robinets temporisés, récupération d'eau de pluie."},
{q:"Relation entre énergie, puissance et temps ?",a:"E = P × t (Wh = W × h ; avec P en kW on obtient des kWh)."},
{q:"Comment mesurer l'énergie consommée ?",a:"Avec un compteur d'énergie, ou en mesurant la puissance et la durée de fonctionnement (E = P × t)."},
{q:"Comment branche-t-on un voltmètre ?",a:"En dérivation (parallèle), aux bornes du dipôle ; bornes V et COM."},
{q:"Comment branche-t-on un ampèremètre ?",a:"En série dans la maille (on ouvre le circuit) ; bornes A et COM."},
{q:"Intérêt de la pince ampèremétrique ?",a:"Mesurer le courant sans ouvrir le circuit : on l'entoure autour du fil."},
{q:"Comment mesure-t-on une puissance avec un wattmètre ?",a:"Tension en dérivation + courant en série (ou avec une pince wattmétrique)."},
{q:"Fléchage récepteur / générateur ?",a:"Récepteur : tension et courant en sens opposés. Générateur : même sens."},
{q:"Méthode pour estimer le coût annuel d'un poste ?",a:"Temps annuel (h) → énergie = P(kW) × t → coût = énergie × prix du kWh → part = coût ÷ total × 100."},
{q:"Salle d'I2D : quel est le poste le plus coûteux ?",a:"Le chauffage : 15 648 kWh, ≈ 782 € sur ≈ 1 185 €, soit 66 % du coût."},
{q:"Temps annuel d'éclairage de la salle d'I2D ?",a:"5 jours × 6 h × 36 semaines = 1 080 h."},
{q:"Écrans en veille : puissance totale ?",a:"390 × 1,5 + 60 × 7 = 1 005 W."},
{q:"Écrans en veille : énergie et coût par an ?",a:"8 760 − 1 440 = 7 320 h de veille ; 1,005 × 7 320 ≈ 7 357 kWh ; × 0,14 ≈ 1 030 €."},
{q:"Rôle de Q1 ?",a:"Sectionneur : couper / isoler l'alimentation."},
{q:"Rôle de F0 ?",a:"Fusibles : protection contre les courts-circuits."},
{q:"Rôle de KM1 ?",a:"Contacteur : commute l'alimentation du moteur ; il est piloté par sa bobine."},
{q:"Rôle de F1 ?",a:"Relais thermique : protège le moteur contre les surcharges."},
{q:"Fusible ou relais thermique : quelle différence ?",a:"Fusible : court-circuit (courant énorme, coupure immédiate). Relais thermique : surcharge (courant un peu trop fort, trop longtemps)."},
{q:"Rôle de M1 ?",a:"Moteur asynchrone triphasé : convertit l'énergie électrique en énergie mécanique."},
{q:"Rôle de T1 ?",a:"Transformateur : abaisse la tension (400 V → 24 V) pour le circuit de commande."},
{q:"Rôles de S1 et S2 ?",a:"S2 : bouton « marche » (contact NO). S1 : bouton « arrêt » (contact NF)."},
{q:"Rôle de H1 ?",a:"Lampe de signalisation : indique que le moteur fonctionne."},
{q:"À quoi sert le contact NO 13/14 de KM1 ?",a:"C'est l'auto-maintien : monté en parallèle de S2, il garde la bobine alimentée quand on relâche S2."},
{q:"Que contient la partie puissance, et la partie commande ?",a:"Puissance (400 V) : Q1, fusibles, contacts de KM1, F1, M1. Commande (24 V) : T1, S1, S2, bobine de KM1, contact de F1, H1."},
{q:"Que se passe-t-il quand on appuie sur S2, puis sur S1 ?",a:"S2 : bobine de KM1 alimentée, moteur en marche, auto-maintien. S1 : bobine coupée, KM1 retombe, moteur arrêté."}
]},

"Charges sur les structures — fiche de révision (TD synthèse)": {
  "cours": "<h2>1. Les actions sur une structure</h2>\n<p>Une structure porteuse doit résister à des <b>actions</b> (agressions extérieures). Pour chacune on précise 4 choses :</p>\n<table>\n<tr><th>Critère</th><th>Question</th><th>Exemples</th></tr>\n<tr><td><b>Nature</b></td><td>Quel phénomène ?</td><td>pesanteur, vent, neige, séisme</td></tr>\n<tr><td><b>Fréquence</b></td><td>Quand / combien de fois ?</td><td><b>permanente</b> (poids), <b>variable</b> (occupation, neige, vent), <b>accidentelle</b> (séisme, incendie, choc)</td></tr>\n<tr><td><b>Localisation</b></td><td>Sur quel élément ?</td><td>la charpente (neige), le tablier (camions), les fondations (séisme)</td></tr>\n<tr><td><b>Intensité</b></td><td>Quelle importance ?</td><td>poids des camions, épaisseur de neige, force du vent, magnitude</td></tr>\n</table>\n<div class=\"callout\"><b>À retenir :</b> les structures doivent résister à des actions nombreuses et variées. Les effets des actions sont à évaluer pour protéger la structure.</div>\n<p><b>Effets possibles :</b> déformations (si l'action est trop forte), déplacements d'éléments, ruptures d'éléments. Exemples du TD : tour de Pise = tassement du sol d'un seul côté ; bus dans un trou = effondrement du sol sous la route (fuite d'eau).</p>\n<p><b>Dispositifs de protection :</b> joint de dilatation (dilatation thermique), contreventement (efforts horizontaux : vent, séisme), amortisseur de haubans (vibrations).</p>\n\n<h2>2. Les types d'actions et leur modélisation</h2>\n<ul>\n<li><b>Actions mécaniques</b> : elles provoquent des effets (déformation, déplacement, rupture).</li>\n<li><b>Phénomènes physiques</b> : ex. la température provoque dilatation ou retrait.</li>\n<li><b>Actions chimiques</b> : acides, sulfates... dégradent les matériaux.</li>\n</ul>\n<p>Selon <b>où</b> elles s'exercent :</p>\n<table>\n<tr><th>Type</th><th>S'exerce sur</th><th>Exemple</th><th>Unité</th></tr>\n<tr><td>Volumique</td><td>un volume</td><td>le poids</td><td>N/m³</td></tr>\n<tr><td>Surfacique</td><td>une surface</td><td>vent, pression de l'eau, dalle</td><td>N/m² ou kN/m²</td></tr>\n<tr><td>Linéique</td><td>une ligne</td><td>muret sur une poutre</td><td>N/m</td></tr>\n<tr><td>Ponctuelle</td><td>un point</td><td>un poteau sur sa fondation</td><td>N</td></tr>\n</table>\n<div class=\"callout\"><b>Modélisation :</b> on représente les actions mécaniques par des <b>flèches sur l'élément qui subit l'action</b> (la flèche donne la direction ; sa longueur / son nombre donne l'intensité).</div>\n<p><b>Exemple Q5 :</b> sur la poutre, flèches vers le bas pour la charge du <i>muret</i> (en haut) et pour la charge de la <i>dalle</i> (en dessous), et flèches vers le haut pour les appuis (poteaux). On sépare les charges selon leur provenance.</p>\n\n<h2>3. Le poids de la structure (charge permanente)</h2>\n<p>Le poids propre s'exerce en permanence : c'est la <b>charge permanente</b>. Forte intensité dans un bâtiment.</p>\n<table>\n<tr><th>Élément</th><th>Formule de la masse</th><th>Unité</th></tr>\n<tr><td>Volume (poteau, fondation)</td><td>m = masse volumique ρ × volume V</td><td>kg/m³ × m³</td></tr>\n<tr><td>Surface (dalle)</td><td>m = masse surfacique × surface S</td><td>kg/m² × m²</td></tr>\n<tr><td>Ligne (poutre, muret)</td><td>m = masse linéique × <b>longueur</b> L</td><td>kg/m × m</td></tr>\n</table>\n<div class=\"callout\"><b>Poids en newtons :</b> P (N) = m (kg) × g, avec g = 9,81 m/s² (souvent arrondi à 10 en classe).</div>\n<p><b>Masse surfacique</b> = ρ × épaisseur. <b>Masse linéique</b> = ρ × section (en m²). Attention : sur la feuille c'est écrit « × volume » pour le linéique, c'est une coquille : c'est bien × longueur.</p>\n<p>Béton armé : ρ = 2500 kg/m³.</p>\n\n<h3>Résultats du TD (béton armé)</h3>\n<table>\n<tr><th>Élément</th><th>Calcul</th><th>Masse</th><th>Poids (g=9,81)</th><th>Poids (g=10)</th></tr>\n<tr><td>Poteau 0,2×0,2×2,8</td><td>0,112 m³ × 2500</td><td>280 kg</td><td>2 747 N</td><td>2 800 N</td></tr>\n<tr><td>Fondation 0,6×0,6×0,4</td><td>0,144 m³ × 2500</td><td><b>360 kg</b></td><td>3 532 N</td><td>3 600 N</td></tr>\n<tr><td>Poutre 0,2×0,2 (5 m)</td><td>0,04 m² × 2500 = 100 kg/m</td><td>500 kg</td><td>981 N/m → 4 905 N</td><td>1 000 N/m → 5 000 N</td></tr>\n<tr><td>Muret 0,2×0,8 (5 m)</td><td>0,16 m² × 2500 = 400 kg/m</td><td>2 000 kg</td><td>3 924 N/m → 19 620 N</td><td>4 000 N/m → 20 000 N</td></tr>\n<tr><td>Dalle ép. 0,2 m</td><td>0,2 × 2500 = 500 kg/m²</td><td>—</td><td>4 905 N/m²</td><td>5 000 N/m²</td></tr>\n</table>\n\n<h2>4. Les charges verticales : « qui supporte qui ? »</h2>\n<p>La pesanteur est verticale descendante. On suit le chemin des charges grâce à l'<b>organigramme des porteurs</b> : la <b>fondation</b> est le premier élément de la chaîne structurelle (elle transmet au sol) ; le dernier élément est celui qui ne porte rien.</p>\n<p><b>Chaîne du TD :</b> Fondations → Poteaux → Poutres → Dalle → Murets. (Dessin : les flèches vont de celui qui porte vers celui qui est porté.)</p>\n\n<h2>5. Transmission des charges : la surface d'influence</h2>\n<ul>\n<li>Dalle portée par <b>2 poutres</b> : chaque poutre porte une <b>demi-surface</b>.</li>\n<li>Dalle portée par <b>plus de 2 poutres</b> : on trace des lignes à <b>45°</b> depuis les angles ; chaque poutre porte la surface de son côté.</li>\n</ul>\n<div class=\"callout\"><b>La surface d'influence de la dalle définit les charges reprises par les poutres.</b></div>\n<h3>Descente de charges au niveau d'un poteau (TD)</h3>\n<p>Dalle 5 m × 5 m sur 2 poutres → 12,5 m² par poutre → 6,25 m² par poteau (2 poteaux par poutre). Poids repris par la fondation d'un poteau (g = 10) :</p>\n<table>\n<tr><th>Élément</th><th>Poids</th></tr>\n<tr><td>Muret (moitié de 20 000 N)</td><td>10 000 N</td></tr>\n<tr><td>Poutre (moitié de 5 000 N)</td><td>2 500 N</td></tr>\n<tr><td>Dalle (6,25 m² × 5 000 N/m²)</td><td>31 250 N</td></tr>\n<tr><td>Poteau</td><td>2 800 N</td></tr>\n<tr><td>Fondation</td><td>3 600 N</td></tr>\n<tr><td><b>Total</b></td><td><b>50 150 N</b></td></tr>\n</table>\n<p><b>Pression sur le sol :</b> σ = F / S = 50 150 / 0,36 = 139 306 Pa ≈ 139 kPa (= 139 kN/m²). Avec g = 9,81 : 49 197 N → ≈ 137 kPa.</p>\n<p>1 Pa = 1 N/m² ; 1 kN/m² = 1 kPa = 1000 Pa.</p>\n\n<h2>6. Les charges d'exploitation (utilisateurs)</h2>\n<p>Charges <b>variables</b> dues à l'usage. Elles sont <b>réglementaires</b> (Eurocodes) et dépendent du type de construction. Si la charge est répartie : <b>qk</b> (kN/m²). Si elle est concentrée : <b>Qk</b> (kN).</p>\n<table>\n<tr><th>Catégorie</th><th>Usage</th><th>qk (kN/m²)</th><th>Qk (kN)</th></tr>\n<tr><td>A</td><td>Habitation (planchers)</td><td>1,5 à 2,0</td><td>2,0 à 3,0</td></tr>\n<tr><td>B</td><td>Bureaux</td><td>2,0 à 3,0</td><td>1,5 à 4,5</td></tr>\n<tr><td>C1</td><td>Tables : écoles, cafés, restaurants</td><td>2,0 à 3,0</td><td>3,0 à 4,0</td></tr>\n<tr><td>C2</td><td>Sièges fixes : cinéma, théâtre, église</td><td>3,0 à 4,0</td><td>2,5 à 7,0</td></tr>\n<tr><td>C3</td><td>Sans obstacle : musée, gare, hall</td><td>3,0 à 5,0</td><td>4,0 à 7,0</td></tr>\n<tr><td>C4</td><td>Activités physiques : dancing, gymnase, scène</td><td>4,5 à 5,0</td><td>3,5 à 7,0</td></tr>\n<tr><td><b>C5</b></td><td><b>Foules : salle de concert, salle de sport, tribunes</b></td><td><b>5,0 à 7,5</b></td><td><b>3,5 à 4,5</b></td></tr>\n<tr><td>D1 / D2</td><td>Commerces / grands magasins</td><td>4,0 à 5,0</td><td>3,5 à 7,0</td></tr>\n</table>\n<div class=\"callout\"><b>Piège :</b> « salle de concert » = <b>C5</b> (pas C4). Maison individuelle = <b>A</b>, planchers : 1,5 à 2,0 kN/m² ou 2,0 à 3,0 kN en charge concentrée.</div>\n<p>Pour passer en pression : 1 kN/m² = 1000 N/m². Charge d'exploitation sur une surface = qk × surface.</p>\n\n<h2>7. Méthode pour l'exercice « abri bus »</h2>\n<ol>\n<li><b>Analyser les composants</b> : fondations/dalle béton, poteaux (montants), ossature et toit, parois vitrées, banc.</li>\n<li><b>Identifier les charges</b> : permanentes (poids propre toit, vitres, banc), variables (neige sur le toit, vent sur les vitres et le toit, usagers sur le banc), accidentelles (choc, vandalisme).</li>\n<li><b>Modèle mécanique plan</b> : vue de face, poteaux verticaux, poutre/toit horizontal, appuis au sol.</li>\n<li><b>Modéliser les actions</b> : flèches vers le bas sur le toit (poids + neige), flèches horizontales sur la façade (vent), flèche ponctuelle sur le banc.</li>\n<li><b>Organigramme de descente de charges</b> : Fondations → Poteaux → Toit (ossature) → Couverture/neige (et vitres portées par les poteaux).</li>\n</ol>\n<p><b>Calcul de masse :</b> toujours convertir en m (cm → ÷100, mm → ÷1000) avant de multiplier par ρ.</p>\n\n<h2>8. Pièges classiques</h2>\n<ul>\n<li>Oublier de convertir les unités (cm → m).</li>\n<li>Confondre masse (kg) et poids (N).</li>\n<li>Muret / poutre : section (m²) × ρ = kg <b>par mètre</b> ; il faut ensuite × longueur.</li>\n<li>Dalle sur 2 poutres : demi-surface ; sur 4 poutres : lignes à 45°.</li>\n<li>σ = F / S en Pa ; ne pas oublier de convertir en kPa si on te le demande.</li>\n</ul>",
  "flashcards": [
    {
      "q": "Quels sont les 4 critères pour décrire une action sur une structure ?",
      "a": "Nature, fréquence, localisation, intensité."
    },
    {
      "q": "Quelles sont les 3 fréquences d'une action ?",
      "a": "Permanente (poids), variable (occupation, neige, vent), accidentelle (séisme, incendie, choc)."
    },
    {
      "q": "Le poids propre d'une structure : quelle fréquence ?",
      "a": "Permanente : c'est la charge permanente (ou charge de poids propre)."
    },
    {
      "q": "Un séisme : quelle fréquence ?",
      "a": "Accidentelle (rare mais très forte)."
    },
    {
      "q": "Quels effets une action trop forte peut-elle provoquer ?",
      "a": "Des déformations, des déplacements d'éléments, des ruptures d'éléments."
    },
    {
      "q": "Rôle d'un joint de dilatation ?",
      "a": "Absorber les variations de longueur dues à la température (dilatation / retrait thermique)."
    },
    {
      "q": "Rôle d'un contreventement ?",
      "a": "Stabiliser la structure face aux efforts horizontaux (vent, séisme)."
    },
    {
      "q": "Rôle d'un amortisseur de haubans ?",
      "a": "Réduire les vibrations des câbles d'un pont."
    },
    {
      "q": "Action volumique : sur quoi s'exerce-t-elle ? Exemple ?",
      "a": "Sur un volume. Exemple : le poids."
    },
    {
      "q": "Action surfacique : sur quoi ? Exemples ?",
      "a": "Sur une surface. Exemples : pression du vent, pression de l'eau, charge de la dalle."
    },
    {
      "q": "Action linéique : sur quoi ? Exemple ?",
      "a": "Sur une ligne (surface assimilable à une ligne). Exemple : un muret posé sur une poutre."
    },
    {
      "q": "Action ponctuelle : sur quoi ? Exemple ?",
      "a": "Sur un point. Exemple : un poteau sur sa fondation."
    },
    {
      "q": "Comment modélise-t-on une action mécanique ?",
      "a": "Par des flèches placées sur l'élément qui subit l'action (direction et intensité)."
    },
    {
      "q": "Formule de la masse d'un élément volumique ?",
      "a": "m = masse volumique × volume (kg/m³ × m³)."
    },
    {
      "q": "Formule de la masse d'une dalle ?",
      "a": "m = masse surfacique × surface (kg/m² × m²). Masse surfacique = ρ × épaisseur."
    },
    {
      "q": "Formule de la masse d'une poutre ou d'un muret ?",
      "a": "m = masse linéique × longueur (kg/m × m). Masse linéique = ρ × section."
    },
    {
      "q": "Formule du poids ?",
      "a": "P (N) = m (kg) × g, avec g = 9,81 m/s² (≈ 10)."
    },
    {
      "q": "Masse volumique du béton armé ?",
      "a": "2500 kg/m³."
    },
    {
      "q": "Masse linéique d'une poutre béton 0,2 m × 0,2 m ?",
      "a": "0,04 m² × 2500 = 100 kg/m."
    },
    {
      "q": "Masse surfacique d'une dalle béton de 20 cm ?",
      "a": "0,2 × 2500 = 500 kg/m²  (≈ 5000 N/m² avec g = 10)."
    },
    {
      "q": "Quel est le premier élément de la chaîne structurelle ?",
      "a": "La fondation (elle transmet les charges au sol)."
    },
    {
      "q": "Ordre de la chaîne des charges dans le TD ?",
      "a": "Fondations → poteaux → poutres → dalle → murets (la charge descend vers le sol)."
    },
    {
      "q": "Dalle portée par 2 poutres : surface d'influence ?",
      "a": "Chaque poutre porte une demi-surface de dalle."
    },
    {
      "q": "Dalle portée par plus de 2 poutres : comment trouver les surfaces ?",
      "a": "Lignes de répartition tracées à 45° depuis les angles."
    },
    {
      "q": "La surface d'influence de la dalle définit quoi ?",
      "a": "Les charges reprises par les poutres."
    },
    {
      "q": "Formule de la contrainte (pression) sur le sol ?",
      "a": "σ = F / S, en Pa (= N/m²)."
    },
    {
      "q": "1 kN/m² = ?",
      "a": "1 kPa = 1000 Pa = 1000 N/m²."
    },
    {
      "q": "Les charges d'exploitation : quelle fréquence, d'où viennent-elles ?",
      "a": "Variables ; réglementaires (Eurocodes), dépendent du type de construction."
    },
    {
      "q": "Différence qk et Qk ?",
      "a": "qk = charge répartie (kN/m²) ; Qk = charge concentrée (kN)."
    },
    {
      "q": "Charge d'exploitation d'un plancher de maison individuelle ?",
      "a": "Catégorie A : qk = 1,5 à 2,0 kN/m² (Qk = 2,0 à 3,0 kN)."
    },
    {
      "q": "Charge d'exploitation d'une salle de concert ?",
      "a": "Catégorie C5 : qk = 5,0 à 7,5 kN/m² (Qk = 3,5 à 4,5 kN)."
    },
    {
      "q": "Catégorie d'un bureau ? Valeurs de qk ?",
      "a": "B : 2,0 à 3,0 kN/m²."
    },
    {
      "q": "Catégorie d'un gymnase ou d'un dancing ?",
      "a": "C4 : 4,5 à 5,0 kN/m²."
    },
    {
      "q": "Catégorie d'un restaurant ou d'une école ?",
      "a": "C1 : 2,0 à 3,0 kN/m²."
    },
    {
      "q": "Catégorie d'un cinéma ou d'un théâtre ?",
      "a": "C2 : 3,0 à 4,0 kN/m²."
    },
    {
      "q": "Quelles actions, en plus des actions mécaniques, subit une structure ?",
      "a": "Phénomènes physiques (température), actions chimiques (acides, sulfates) — en plus des actions mécaniques."
    }
  ],
  "exercices": [
    {
      "niveau": "Moyen",
      "enonce": "<p><strong>Classer les actions</strong></p><p>Pour chaque action, donne la fréquence (permanente / variable / accidentelle) et où elle s'exerce : (a) le poids d'un mur, (b) la neige sur un toit, (c) un séisme, (d) la foule dans une salle de concert, (e) un camion sur un pont.</p>",
      "aide": "",
      "correction": "<p>(a) permanente, sur le mur lui-même puis sur ce qui le porte. (b) variable, sur la charpente/toiture. (c) accidentelle, sur les fondations et toute la structure. (d) variable (exploitation), sur le plancher. (e) variable (ou exceptionnelle si très lourd), sur le tablier du pont.</p>"
    },
    {
      "niveau": "Moyen",
      "enonce": "<p><strong>Masse et poids d'un poteau</strong></p><p>Un poteau en béton armé (2500 kg/m³) mesure 0,3 m × 0,3 m × 3 m. Calcule sa masse puis son poids (g = 9,81).</p>",
      "aide": "",
      "correction": "<p>V = 0,3 × 0,3 × 3 = 0,27 m³. m = 0,27 × 2500 = 675 kg. P = 675 × 9,81 ≈ 6 622 N (6 750 N avec g = 10).</p>"
    },
    {
      "niveau": "Moyen",
      "enonce": "<p><strong>Masse linéique d'une poutre</strong></p><p>Une poutre béton a une section de 25 cm × 40 cm et une longueur de 6 m. Donne sa masse linéique (kg/m), sa masse et son poids (g = 9,81).</p>",
      "aide": "",
      "correction": "<p>Section = 0,25 × 0,4 = 0,1 m². Masse linéique = 0,1 × 2500 = 250 kg/m. Masse = 250 × 6 = 1 500 kg. Poids = 1 500 × 9,81 = 14 715 N (soit 2 452 N/m).</p>"
    },
    {
      "niveau": "Moyen",
      "enonce": "<p><strong>Masse surfacique d'une dalle</strong></p><p>Une dalle de 6 m × 4 m a une épaisseur de 25 cm (béton 2500 kg/m³). Donne sa masse surfacique, sa masse totale et son poids surfacique (g = 9,81).</p>",
      "aide": "",
      "correction": "<p>Masse surfacique = 0,25 × 2500 = 625 kg/m². Surface = 24 m² → masse = 15 000 kg. Poids surfacique = 625 × 9,81 ≈ 6 131 N/m².</p>"
    },
    {
      "niveau": "Moyen",
      "enonce": "<p><strong>Surface d'influence</strong></p><p>La dalle de l'exercice précédent (6 m × 4 m) est portée par 2 poutres de 6 m (sur les côtés longs). Quelle surface reprend chaque poutre ? Quel est le poids de dalle repris par chaque poutre ?</p>",
      "aide": "",
      "correction": "<p>2 poutres → demi-surface : 24 / 2 = 12 m². Poids = 12 × 6 131 ≈ 73 575 N (≈ 73,6 kN).</p>"
    },
    {
      "niveau": "Moyen",
      "enonce": "<p><strong>Charge d'exploitation sur une poutre</strong></p><p>La dalle de 12 m² portée par une poutre est celle d'un bureau (catégorie B). Prends la valeur haute de qk. Quelle charge d'exploitation reprend la poutre ?</p>",
      "aide": "",
      "correction": "<p>Catégorie B : qk = 2,0 à 3,0 kN/m², on prend 3,0. Charge = 3,0 × 12 = 36 kN (36 000 N).</p>"
    },
    {
      "niveau": "Moyen",
      "enonce": "<p><strong>Pression sur le sol</strong></p><p>Une fondation de 0,5 m × 0,5 m reçoit une charge de 60 000 N. Calcule la contrainte exercée sur le sol en Pa puis en kPa.</p>",
      "aide": "",
      "correction": "<p>S = 0,25 m². σ = 60 000 / 0,25 = 240 000 Pa = 240 kPa (= 0,24 MPa).</p>"
    },
    {
      "niveau": "Moyen",
      "enonce": "<p><strong>Choisir la catégorie d'usage</strong></p><p>Donne la catégorie et la valeur de qk pour : (a) une chambre d'hôtel, (b) un restaurant, (c) un musée, (d) un gymnase, (e) une salle de concert.</p>",
      "aide": "",
      "correction": "<p>(a) A : 1,5 à 2,0. (b) C1 : 2,0 à 3,0. (c) C3 : 3,0 à 5,0. (d) C4 : 4,5 à 5,0. (e) C5 : 5,0 à 7,5 kN/m².</p>"
    },
    {
      "niveau": "Moyen",
      "enonce": "<p><strong>Abri bus (type évaluation)</strong></p><p>Pour un abri bus (toit, 4 poteaux, parois vitrées, banc, dalle de fondation) : (1) liste les charges mécaniques avec leur fréquence, (2) fais l'organigramme de descente de charges, (3) décris la modélisation par flèches.</p>",
      "aide": "",
      "correction": "<p>(1) Permanentes : poids du toit, des vitres, des poteaux, du banc. Variables : neige sur le toit, vent sur les vitres et le toit, usagers sur le banc. Accidentelle : choc de véhicule. (2) Fondations → poteaux → ossature du toit → couverture ; vitres et banc portés aussi jusqu'aux fondations. (3) Flèches vers le bas réparties sur le toit (poids + neige), flèches horizontales sur la façade (vent), flèche ponctuelle sur le banc, flèches vers le haut aux appuis (poteaux sur fondations).</p>"
    },
    {
      "niveau": "Moyen",
      "enonce": "<p><strong>Éval blanche — descente de charges (10 pts)</strong></p><p>Un mini-bâtiment : dalle béton 4 m × 4 m, épaisseur 20 cm, portée par 2 poutres de 0,2 × 0,2 m (4 m), chacune sur 2 poteaux 0,2 × 0,2 × 3 m, fondations 0,5 × 0,5 × 0,4 m. Béton 2500 kg/m³, g = 10. (a) Surface d'influence d'une poutre ? (b) Poids de dalle sur un poteau ? (c) Poids total reposant sur le sol sous un poteau (dalle + demi-poutre + poteau + fondation) ? (d) Contrainte sur le sol ?</p>",
      "aide": "",
      "correction": "<p>(a) 16 / 2 = 8 m² par poutre (4 m² par poteau). (b) Masse surfacique dalle = 0,2 × 2500 = 500 kg/m² → 5 000 N/m² ; × 4 m² = 20 000 N. (c) Poutre : 0,04 × 2500 = 100 kg/m → 4 m = 400 kg = 4 000 N, moitié = 2 000 N. Poteau : 0,04 × 3 × 2500 = 300 kg = 3 000 N. Fondation : 0,25 × 0,4 × 2500 = 250 kg = 2 500 N. Total = 20 000 + 2 000 + 3 000 + 2 500 = 27 500 N. (d) S = 0,25 m² → σ = 27 500 / 0,25 = 110 000 Pa = 110 kPa.</p>"
    }
  ]
},

};

// Corrections de cartes déjà présentes chez l'élève (sa progression de révision est conservée)
PREBUILT_FIXES.push(...[
 {
  "s": "Ingénierie & Dév. Durable",
  "ch": "Structures & résistance des matériaux",
  "oldQ": "Coefficient de sécurité — formule et règle",
  "oldA": "s = Re / σ_admissible. Toujours supérieur à 1 dans un dimensionnement réel, pour garder une marge face aux incertitudes.",
  "a": "s = Re / σ_max, où σ_max est la contrainte maximale réellement subie. Toujours supérieur à 1 dans un dimensionnement réel, pour garder une marge face aux incertitudes (on en déduit σ_adm = Re / s)."
 },
 {
  "s": "Ingénierie & Dév. Durable",
  "ch": "Systèmes automatisés : capteurs, actionneurs & GRAFCET",
  "oldQ": "Chaîne d'information — schéma en 3 blocs",
  "oldA": "Capteur (acquérir) → Partie commande / microcontrôleur (traiter) → Actionneur (agir).",
  "q": "Système automatisé — schéma en 3 blocs",
  "a": "Capteur (acquérir) → Partie commande / microcontrôleur (traiter) → Actionneur (agir), avec souvent un pré-actionneur entre les deux derniers. Ne pas confondre avec la chaîne d'information (Acquérir → Traiter → Communiquer)."
 }
]);
