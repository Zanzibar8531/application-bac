/* BACMASTER — maths-droites.js — Maths : Fonctions affines & droites, Automatismes, Dérivation (1ʳᵉ et 2ᵉ parties) */

Object.assign(PREBUILT["Maths"], {
 "Fonctions affines & droites": {
  "cours": "<div class=\"attention-box\"><strong>Ce qui tombe à l'évaluation (chap. 03) :</strong> reconnaître une fonction affine, calculer sa <em>pente</em>, trouver l'équation d'une droite (par deux points, ou parallèle à une autre), <em>tracer</em> une droite, étudier un <em>signe</em> (tableau) et résoudre une inéquation produit, savoir si deux droites sont <em>sécantes ou parallèles</em> et trouver leur point d'intersection. Tout repose sur un seul nombre : la <mark>pente $m$</mark>.</div>\n\n<h3>1. Fonction affine</h3>\n<div class=\"formula-box\">$f(x) = mx + p$ &nbsp; ($m$ et $p$ sont deux réels fixés)</div>\n<ul>\n<li>$m$ = <strong>coefficient directeur</strong> (la pente) : de combien $f(x)$ change quand $x$ augmente de 1.</li>\n<li>$p$ = <strong>ordonnée à l'origine</strong> : la valeur de $f(0)$, là où la droite coupe l'axe des ordonnées.</li>\n</ul>\n<p><strong>Exemple 1.</strong> $f(x) = 2 - 0{,}5x$ s'écrit $-0{,}5x + 2$ : $m = -0{,}5$ et $p = 2$. <em>Attention : on lit les signes, et on remet dans l'ordre « $mx + p$ ».</em></p>\n<p><strong>Cas particuliers :</strong> si $p = 0$, $f(x) = mx$ est <strong>linéaire</strong> (la droite passe par l'origine, ex. $g(x)=-3x$) ; si $m = 0$, $f(x) = p$ est <strong>constante</strong> (droite horizontale, ex. $h(x)=-2$).</p>\n<div class=\"retenir-box\">La courbe d'une fonction affine est une <mark>droite</mark> qui coupe l'axe des ordonnées. Pour la tracer il suffit de <strong>2 points</strong> (ou : on part de $(0\\,;p)$ puis on avance de 1 en $x$ et on monte de $m$).</div>\n<div class=\"attention-box\">$x^2$, $\\dfrac1x$, $\\sqrt x$ ne sont <strong>pas</strong> affines : une fonction affine n'a que du $x$ « à la puissance 1 ».</div>\n\n<h3>2. Le taux d'accroissement d'une fonction affine vaut toujours $m$</h3>\n<div class=\"formula-box\">Pour tous réels $x_1 \\neq x_2$ : &nbsp; $\\dfrac{f(x_2)-f(x_1)}{x_2-x_1} = m$</div>\n<p><em>Démonstration :</em> $\\dfrac{mx_2+p-(mx_1+p)}{x_2-x_1} = \\dfrac{mx_2 - mx_1}{x_2 - x_1} = \\dfrac{m(x_2-x_1)}{x_2-x_1} = m$. Le $p$ disparaît, et on simplifie.</p>\n<p>Autrement dit : <mark>les accroissements de $f(x)$ sont proportionnels aux accroissements de $x$</mark>. C'est ce qui rend la croissance « linéaire ».</p>\n<p><strong>Exemple 4.</strong> Une ville passe de 2 500 habitants (2015) à 2 800 (2020), croissance supposée linéaire. Taux : $\\dfrac{2800-2500}{2020-2015} = \\dfrac{300}{5} = 60$. <strong>Interprétation :</strong> la population augmente de 60 habitants par an.</p>\n\n<h3>3. Déterminer une fonction affine (méthode en 2 temps)</h3>\n<ol>\n<li>On trouve $m$ avec la formule $m = \\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$.</li>\n<li>On trouve $p$ en <mark>remplaçant</mark> $m$, $x$ et $f(x)$ par les valeurs d'un point connu dans $f(x) = mx+p$.</li>\n</ol>\n<p><strong>Exemple 5.</strong> Après 100 km il reste 50 L ; après 400 km il reste 33,5 L. $m = \\dfrac{33{,}5 - 50}{400 - 100} = \\dfrac{-16{,}5}{300} = -0{,}055$ (on perd 0,055 L par km). Avec le point $(100\\,;50)$ : $50 = -0{,}055 \\times 100 + p \\Rightarrow p = 55{,}5$. Donc <strong>$f(x) = -0{,}055x + 55{,}5$</strong> (vérif : $f(400) = 55{,}5 - 22 = 33{,}5$ ✓).</p>\n<p><strong>Application :</strong> après 735 km il reste $f(735) = -0{,}055\\times 735 + 55{,}5 = \\mathbf{15{,}075}$ L ($\\approx 15{,}1$ L). <em>Dans l'autre sens :</em> réservoir vide quand $f(x) = 0$, soit $x = \\dfrac{55{,}5}{0{,}055} \\approx 1\\,009$ km.</p>\n\n<h3>4. Sens de variation</h3>\n<div class=\"formula-box\">Si $m &gt; 0$ : $f$ strictement <strong>croissante</strong> sur $\\mathbb{R}$. &nbsp; Si $m &lt; 0$ : strictement <strong>décroissante</strong>. &nbsp; Si $m = 0$ : constante.</div>\n<p><strong>Exemple 6.</strong> $f : x \\mapsto 2x - 3$ est <strong>croissante</strong> ($m = 2 &gt; 0$) ; $g : x \\mapsto 5 - 6x$ est <strong>décroissante</strong> ($m = -6 &lt; 0$).</p>\n\n<h3>5. Signe de $mx + p$ (avec $m \\neq 0$)</h3>\n<div class=\"formula-box\">$mx + p = 0 \\iff x = -\\dfrac{p}{m}$</div>\n<p>L'expression s'annule en $-\\dfrac pm$, et change de signe à cet endroit :</p>\n<table class=\"formula-table\">\n<tr><th>$x$</th><th>$-\\infty$</th><th>$-p/m$</th><th>$+\\infty$</th></tr>\n<tr><td>$mx+p$ si $m &gt; 0$</td><td>−</td><td>0</td><td>+</td></tr>\n<tr><td>$mx+p$ si $m &lt; 0$</td><td>+</td><td>0</td><td>−</td></tr>\n</table>\n<div class=\"retenir-box\">Phrase à retenir : <strong>« du signe de $m$ après la racine, du signe opposé avant »</strong>. (Dans ton cours : « signe de $-a$ » à gauche, « signe de $a$ » à droite, avec $a=m$.)</div>\n<p><strong>Exemple 7.</strong> $A = 2x - 3$ : racine $\\dfrac32$, $m = 2 &gt; 0$ → négatif avant $1{,}5$, positif après. $B = 5 - 6x$ : racine $\\dfrac56$, $m = -6 &lt; 0$ → positif avant $\\dfrac56$, négatif après.</p>\n\n<h3>6. Résoudre une inéquation produit</h3>\n<p><strong>Exemple 8.</strong> $(2x-5)(7-x) \\leq 0$.</p>\n<ol>\n<li>Racines : $2x - 5 = 0 \\Rightarrow x = \\dfrac52$ ; $7 - x = 0 \\Rightarrow x = 7$.</li>\n<li>Tableau (une ligne par facteur, puis le produit : <mark>règle des signes</mark>) :</li>\n</ol>\n<table class=\"formula-table\">\n<tr><th>$x$</th><th>$-\\infty$</th><th>$5/2$</th><th>$7$</th><th>$+\\infty$</th></tr>\n<tr><td>$2x-5$</td><td>−</td><td>0 +</td><td>+</td><td>+</td></tr>\n<tr><td>$7-x$</td><td>+</td><td>+</td><td>0 −</td><td>−</td></tr>\n<tr><td>produit</td><td>−</td><td>0 +</td><td>0 −</td><td>−</td></tr>\n</table>\n<p>On veut « $\\leq 0$ » : $\\mathcal{S} = \\left]-\\infty\\,;\\dfrac52\\right] \\cup [7\\,;+\\infty[$. <em>Crochets fermés car l'inégalité est large ($\\leq$) : les racines font partie des solutions.</em></p>\n<div class=\"attention-box\">Test express : prends $x = 0$ : $(-5)(7) = -35 \\leq 0$ ✓ (0 est dans la zone solution) ; $x = 3$ : $(1)(4) = 4 &gt; 0$ ✓ (3 est hors solution).</div>\n\n<h3>7. Droites du plan</h3>\n<div class=\"formula-box\">Droite <strong>non verticale</strong> : équation réduite $y = mx + p$ &nbsp; | &nbsp; Droite <strong>verticale</strong> (parallèle à l'axe des ordonnées) : $x = k$</div>\n<ul>\n<li>$m$ = pente, $p$ = ordonnée à l'origine.</li>\n<li>Une droite verticale $x = k$ n'a <strong>ni pente ni ordonnée à l'origine</strong> (ce n'est pas la courbe d'une fonction).</li>\n<li><strong>Vecteur directeur</strong> : $\\vec u\\begin{pmatrix}1\\\\ m\\end{pmatrix}$ pour $y = mx+p$ ; $\\vec j\\begin{pmatrix}0\\\\ 1\\end{pmatrix}$ pour $x = k$ (tout multiple convient aussi).</li>\n</ul>\n<p><strong>Exemple 9.</strong> $y = -3x + 5$ : $m = -3$, $p = 5$, vecteur directeur $\\begin{pmatrix}1\\\\-3\\end{pmatrix}$ (ou $\\begin{pmatrix}-1\\\\3\\end{pmatrix}$, c'est l'opposé : même direction). La droite $x = -6$ a pour vecteur directeur $\\begin{pmatrix}0\\\\1\\end{pmatrix}$.</p>\n<p><em>Équation du type $ax+by+c=0$ :</em> si $b \\neq 0$ la droite est sécante avec l'axe des ordonnées, $y = -\\dfrac{a}{b}x - \\dfrac{c}{b}$ donc $m = -\\dfrac ab$ et $p = -\\dfrac cb$ (vecteur directeur $\\begin{pmatrix}-b\\\\a\\end{pmatrix}$). Si $b = 0$ : droite verticale.</p>\n<p><em>Les 4 cas :</em> pente positive (la droite monte), négative (elle descend), nulle (horizontale), et droite verticale $x=k$ (pas de pente).</p><svg viewBox=\"0 0 330 250\" role=\"img\" style=\"width:100%;max-width:420px;display:block;margin:12px auto\"><line x1=\"15\" y1=\"241\" x2=\"15\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"48\" y1=\"241\" x2=\"48\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"81\" y1=\"241\" x2=\"81\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"114\" y1=\"241\" x2=\"114\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"147\" y1=\"241\" x2=\"147\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"180\" y1=\"241\" x2=\"180\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"213\" y1=\"241\" x2=\"213\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"246\" y1=\"241\" x2=\"246\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"279\" y1=\"241\" x2=\"279\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"312\" y1=\"241\" x2=\"312\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"241\" x2=\"312\" y2=\"241\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"208\" x2=\"312\" y2=\"208\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"175\" x2=\"312\" y2=\"175\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"142\" x2=\"312\" y2=\"142\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"109\" x2=\"312\" y2=\"109\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"76\" x2=\"312\" y2=\"76\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"43\" x2=\"312\" y2=\"43\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"10\" x2=\"312\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"142\" x2=\"312\" y2=\"142\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"147\" y1=\"241\" x2=\"147\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"15\" y1=\"192\" x2=\"279\" y2=\"126\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><text x=\"275\" y=\"120\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"end\">m>0</text><line x1=\"15\" y1=\"43\" x2=\"279\" y2=\"175\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><text x=\"275\" y=\"169\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"end\">m<0</text><line x1=\"15\" y1=\"76\" x2=\"279\" y2=\"76\" stroke=\"#16a34a\" stroke-width=\"2.4\"/><text x=\"275\" y=\"70\" font-size=\"13\" fill=\"#16a34a\" text-anchor=\"end\">m=0</text><line x1=\"81\" y1=\"241\" x2=\"81\" y2=\"10\" stroke=\"#7c3aed\" stroke-width=\"2.4\"/><text x=\"77\" y=\"4\" font-size=\"13\" fill=\"#7c3aed\" text-anchor=\"end\">x = −2</text></svg>\n<h3>8. Calculer la pente à partir de deux points</h3>\n<div class=\"formula-box\">$A(x_A\\,;y_A)$, $B(x_B\\,;y_B)$ avec $x_A \\neq x_B$ : &nbsp; $m = \\dfrac{y_B - y_A}{x_B - x_A} = \\dfrac{\\Delta y}{\\Delta x}$</div>\n<p>$\\Delta$ signifie « différence » : on fait <mark>(différence des ordonnées) ÷ (différence des abscisses)</mark>, dans le <strong>même ordre</strong> en haut et en bas.</p>\n<p><strong>Méthode : équation de la droite $(AB)$.</strong></p>\n<ul>\n<li>Si $x_A = x_B = k$ : $(AB)$ est verticale, d'équation <strong>$x = k$</strong>.</li>\n<li>Sinon : on calcule $m$, puis on trouve $p$ en utilisant les coordonnées de $A$ <em>ou</em> de $B$.</li>\n</ul>\n<p><strong>Exemple.</strong> $A(0\\,;-1)$ et $B(3\\,;1)$ : $m = \\dfrac{1-(-1)}{3-0} = \\dfrac23$ ; $A$ donne $p = -1$. Donc <strong>$y = \\dfrac23x - 1$</strong>. Sur la figure : on avance de 3, on monte de 2.</p>\n<svg viewBox=\"0 0 330 250\" role=\"img\" style=\"width:100%;max-width:420px;display:block;margin:12px auto\"><line x1=\"15\" y1=\"241\" x2=\"15\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"48\" y1=\"241\" x2=\"48\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"81\" y1=\"241\" x2=\"81\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"114\" y1=\"241\" x2=\"114\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"147\" y1=\"241\" x2=\"147\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"180\" y1=\"241\" x2=\"180\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"213\" y1=\"241\" x2=\"213\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"246\" y1=\"241\" x2=\"246\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"279\" y1=\"241\" x2=\"279\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"312\" y1=\"241\" x2=\"312\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"241\" x2=\"312\" y2=\"241\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"208\" x2=\"312\" y2=\"208\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"175\" x2=\"312\" y2=\"175\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"142\" x2=\"312\" y2=\"142\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"109\" x2=\"312\" y2=\"109\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"76\" x2=\"312\" y2=\"76\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"43\" x2=\"312\" y2=\"43\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"10\" x2=\"312\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"142\" x2=\"312\" y2=\"142\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"147\" y1=\"241\" x2=\"147\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"48\" y1=\"241\" x2=\"296\" y2=\"76\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><text x=\"292\" y=\"70\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"end\">d</text><circle cx=\"147\" cy=\"175\" r=\"4\" fill=\"#e11d48\"/><text x=\"153\" y=\"169\" font-size=\"13\" fill=\"currentColor\">A(0 ; −1)</text><circle cx=\"246\" cy=\"109\" r=\"4\" fill=\"#e11d48\"/><text x=\"252\" y=\"103\" font-size=\"13\" fill=\"currentColor\">B(3 ; 1)</text><polyline points=\"147,175 246,175 246,109\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"196\" y=\"191\" font-size=\"13\" fill=\"#f59e0b\" text-anchor=\"middle\">Δx = 3</text><text x=\"252\" y=\"142\" font-size=\"13\" fill=\"#f59e0b\">Δy = 2</text></svg>\n<h3>9. Lire l'équation d'une droite sur un graphique</h3>\n<ol>\n<li>Lis $p$ : l'ordonnée du point où la droite coupe l'axe des ordonnées.</li>\n<li>Choisis <strong>deux points à coordonnées lisibles</strong> (sur des croisements de la grille) et calcule $m = \\Delta y/\\Delta x$.</li>\n<li>Droite <strong>horizontale</strong> à la hauteur $c$ : $y = c$ ($m = 0$). Droite <strong>verticale</strong> à l'abscisse $k$ : $x = k$.</li>\n</ol>\n<p><strong>Exemple 10 (le graphique de ta feuille) :</strong> $d_1 : x = -3$ ; $d_2 : y = \\dfrac14x + 2$ (passe par $(0\\,;2)$ et $(4\\,;3)$) ; $d_3 : y = \\dfrac23x - 1$ ; $d_4 : y = -2{,}5$ ; $d_5 : y = -\\dfrac13x + \\dfrac{10}{3}$ (passe par $(0\\,;\\tfrac{10}3)$ et $(4\\,;2)$, soit $+3{,}333\\ldots$).</p>\n<p><strong>Un point appartient-il à la droite ?</strong> On remplace ses coordonnées dans l'équation. $Z(2\\,;0{,}3)$ et $d_3$ : $\\dfrac23\\times 2 - 1 = \\dfrac13 \\approx 0{,}333 \\neq 0{,}3$ donc <strong>$Z \\notin d_3$</strong>.</p>\n\n<h3>10. Tracer une droite à partir de son équation</h3>\n<ul>\n<li><strong>Méthode 1 :</strong> calculer deux points (ex. $x = 0$ et $x = 2$) et les relier.</li>\n<li><strong>Méthode 2 :</strong> placer $(0\\,;p)$, puis « avancer de 1, monter de $m$ » (si $m = \\tfrac34$ : avancer de 4, monter de 3).</li>\n</ul>\n<p><strong>Exemple 11 :</strong> $d_6: y=-2x+1$ passe par $(0\\,;1)$ et $(1\\,;-1)$ ; $d_7: y=0{,}5x+2$ par $(0\\,;2)$ et $(2\\,;3)$ ; $d_8: y=\\tfrac34x-2$ par $(0\\,;-2)$ et $(4\\,;1)$ ; $d_9: x=-2$ verticale ; $d_{10}: y=-\\tfrac13x-2$ par $(0\\,;-2)$ et $(3\\,;-3)$.</p>\n\n<h3>11. Positions relatives de deux droites</h3>\n<div class=\"formula-box\">$d : y = mx+p$ et $d' : y = m'x+p'$ sont <strong>parallèles</strong> $\\iff$ $m = m'$.<br>Si en plus $p = p'$ : elles sont <strong>confondues</strong> (même droite). Si $m \\neq m'$ : elles sont <strong>sécantes</strong> (un seul point commun).</div>\n<svg viewBox=\"0 0 330 250\" role=\"img\" style=\"width:100%;max-width:420px;display:block;margin:12px auto\"><line x1=\"15\" y1=\"241\" x2=\"15\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"48\" y1=\"241\" x2=\"48\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"81\" y1=\"241\" x2=\"81\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"114\" y1=\"241\" x2=\"114\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"147\" y1=\"241\" x2=\"147\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"180\" y1=\"241\" x2=\"180\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"213\" y1=\"241\" x2=\"213\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"246\" y1=\"241\" x2=\"246\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"279\" y1=\"241\" x2=\"279\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"312\" y1=\"241\" x2=\"312\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"241\" x2=\"312\" y2=\"241\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"208\" x2=\"312\" y2=\"208\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"175\" x2=\"312\" y2=\"175\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"142\" x2=\"312\" y2=\"142\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"109\" x2=\"312\" y2=\"109\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"76\" x2=\"312\" y2=\"76\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"43\" x2=\"312\" y2=\"43\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"10\" x2=\"312\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"15\" y1=\"142\" x2=\"312\" y2=\"142\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"147\" y1=\"241\" x2=\"147\" y2=\"10\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"15\" y1=\"142\" x2=\"279\" y2=\"10\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><text x=\"275\" y=\"4\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"end\">d : y = 0,5x + 2</text><line x1=\"15\" y1=\"241\" x2=\"279\" y2=\"109\" stroke=\"#16a34a\" stroke-width=\"2.4\"/><text x=\"275\" y=\"103\" font-size=\"13\" fill=\"#16a34a\" text-anchor=\"end\">d' : y = 0,5x − 1</text><circle cx=\"147\" cy=\"76\" r=\"4\" fill=\"#e11d48\"/><text x=\"153\" y=\"70\" font-size=\"13\" fill=\"currentColor\"></text><circle cx=\"147\" cy=\"175\" r=\"4\" fill=\"#e11d48\"/><text x=\"153\" y=\"169\" font-size=\"13\" fill=\"currentColor\"></text></svg>\n<p><strong>Exemple 12.</strong> $y = 2x+5$ et $y = 5x+2$ : $2 \\neq 5$ donc sécantes. Intersection : on <mark>résout le système</mark> (les $y$ sont égaux) : $2x + 5 = 5x + 2 \\Rightarrow -3x = -3 \\Rightarrow x = 1$, puis $y = 2\\times 1 + 5 = 7$. Point d'intersection : <strong>$(1\\,;7)$</strong> (vérif : $5\\times1+2 = 7$ ✓).</p>\n<p><strong>Exemple 13.</strong> Droite parallèle à $d : y = 3x - 1$ passant par $A(5\\,;6)$. Parallèle ⇒ même pente : $y = 3x + b$. Elle passe par $A$ : $6 = 3\\times 5 + b \\Rightarrow b = -9$. Équation : <strong>$y = 3x - 9$</strong>.</p>\n\n<h3>12. Erreurs à éviter</h3>\n<div class=\"attention-box\">\n❌ Calculer $\\dfrac{x_B-x_A}{y_B-y_A}$ (à l'envers) : la pente est « $\\Delta y$ sur $\\Delta x$ ».<br>\n❌ Mélanger l'ordre : $\\dfrac{y_B - y_A}{x_A - x_B}$ donne le signe opposé.<br>\n❌ Dire que $x = 4$ est « de la forme $y = mx+p$ » : c'est une droite verticale, sans pente.<br>\n❌ Oublier de <strong>changer le sens</strong> d'une inégalité quand on multiplie ou divise par un nombre négatif.<br>\n❌ Dans un tableau de signes, se tromper de sens pour $7 - x$ (ici $m = -1 &lt; 0$ : positif avant 7, négatif après).<br>\n❌ Calculer $p$ avec $x$ et $y$ inversés : on remplace $x$ par l'abscisse et $y$ par l'ordonnée.\n</div>",
  "exercices": [
   {
    "niveau": "Facile",
    "enonce": "<p>Pour chaque fonction, dis si elle est affine, linéaire, constante ou rien de tout cela, et donne $m$ et $p$ quand c'est possible : $f(x)=3x-7$ ; $g(x)=-2x$ ; $h(x)=5$ ; $k(x)=2-0{,}5x$ ; $l(x)=x^2+1$.</p>",
    "aide": "Remets chaque expression sous la forme mx + p. Linéaire : p = 0. Constante : m = 0.",
    "correction": "<p>$f$ affine : $m=3$, $p=-7$. $g$ <strong>linéaire</strong> : $m=-2$, $p=0$. $h$ <strong>constante</strong> : $m=0$, $p=5$. $k$ affine : $k(x) = -0{,}5x+2$ donc $m=-0{,}5$, $p=2$. $l$ <strong>n'est pas affine</strong> (il y a un $x^2$).</p>"
   },
   {
    "niveau": "Facile",
    "enonce": "<p>Soit $f(x) = -4x+3$. Calcule le taux d'accroissement de $f$ entre 1 et 6. Que remarques-tu ?</p>",
    "aide": "Calcule f(1) et f(6) puis (f(6) − f(1)) / (6 − 1).",
    "correction": "<p>$f(1) = -1$ et $f(6) = -21$. Taux $= \\dfrac{-21-(-1)}{6-1} = \\dfrac{-20}{5} = -4$. On retrouve <strong>$m = -4$</strong> : pour une fonction affine, le taux d'accroissement vaut toujours $m$, quels que soient les deux points choisis.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>La population d'une ville passe de 2 500 habitants en 2015 à 2 800 en 2020 (croissance linéaire). 1) Calcule le taux d'accroissement et interprète-le. 2) On note $f(x)$ la population $x$ années après 2015. Donne $f(x)$. 3) Quelle population en 2030 ?</p>",
    "aide": "Taux = variation de population ÷ variation d'années. Pour p, utilise f(0) = 2500.",
    "correction": "<p>1) $\\dfrac{2800-2500}{5} = 60$ : <strong>+60 habitants par an</strong>. 2) $f(x) = 60x + 2500$ ($f(0) = 2500$). 3) 2030 correspond à $x = 15$ : $f(15) = 60\\times15+2500 = \\mathbf{3\\,400}$ habitants.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Un automobiliste a fait le plein : après 100 km il reste 50 L, après 400 km il reste 33,5 L ; $f$ (volume restant en fonction des km) est affine. 1) Détermine $f$. 2) Combien reste-t-il après 735 km ? 3) Au bout de combien de km le réservoir est-il vide ?</p>",
    "aide": "m = (33,5 − 50)/(400 − 100). Puis remplace un point pour trouver p. Réservoir vide : f(x) = 0.",
    "correction": "<p>1) $m = \\dfrac{33{,}5-50}{300} = -0{,}055$. $50 = -0{,}055\\times100 + p \\Rightarrow p = 55{,}5$. $f(x) = -0{,}055x+55{,}5$.<br>2) $f(735) = -0{,}055\\times735+55{,}5 = 15{,}075$ L ≈ <strong>15,1 L</strong>.<br>3) $-0{,}055x + 55{,}5 = 0 \\Rightarrow x = \\dfrac{55{,}5}{0{,}055} \\approx \\mathbf{1\\,009}$ km.</p>"
   },
   {
    "niveau": "Facile",
    "enonce": "<p>Donne le sens de variation et la valeur qui annule : $f(x)=2x-3$ et $g(x)=5-6x$.</p>",
    "aide": "Le signe de m donne le sens ; mx + p = 0 donne x = −p/m.",
    "correction": "<p>$f$ : $m=2&gt;0$ → <strong>croissante</strong> ; $2x-3=0 \\Rightarrow x=\\dfrac32$. $g$ : $m=-6&lt;0$ → <strong>décroissante</strong> ; $5-6x=0 \\Rightarrow x=\\dfrac56$.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Donne, à l'aide d'un tableau, le signe de $A = 2x-3$ et de $B = 5-6x$.</p>",
    "aide": "Racine d'abord, puis signe de m après la racine.",
    "correction": "<p>$A$ : racine $\\dfrac32$, $m=2&gt;0$ : <strong>− sur $]-\\infty;\\tfrac32[$, 0 en $\\tfrac32$, + sur $]\\tfrac32;+\\infty[$</strong>.<br>$B$ : racine $\\dfrac56$, $m=-6&lt;0$ : <strong>+ sur $]-\\infty;\\tfrac56[$, 0 en $\\tfrac56$, − sur $]\\tfrac56;+\\infty[$</strong>.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Résous $(2x-5)(7-x) \\leq 0$ avec un tableau de signes, puis vérifie avec une valeur test.</p>",
    "aide": "Une ligne par facteur, une ligne pour le produit (règle des signes). Racines : 5/2 et 7.",
    "correction": "<p>$2x-5$ : − puis + (racine $2{,}5$). $7-x$ : + puis − (racine $7$). Produit : <strong>− / + / −</strong>.<br>$\\mathcal S = \\left]-\\infty;\\dfrac52\\right]\\cup[7;+\\infty[$.<br>Tests : $x=0$ → $-35\\leq0$ ✓ ; $x=3$ → $4&gt;0$ donc 3 est exclu ✓.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Résous : a) $4-3x \\leq 10$ ; b) $(x-1)(x+4) &gt; 0$ ; c) $(3x+6)(4-2x) \\geq 0$.</p>",
    "aide": "Pour a) attention au sens quand on divise par un négatif. Pour b) et c) : tableau de signes.",
    "correction": "<p>a) $-3x\\leq6 \\Rightarrow x \\geq -2$ (le sens <strong>change</strong>) : $\\mathcal S=[-2;+\\infty[$.<br>b) racines $1$ et $-4$ ; produit + à l'extérieur : $\\mathcal S=]-\\infty;-4[\\cup]1;+\\infty[$.<br>c) racines $-2$ et $2$ ; $3x+6$ : − puis + ; $4-2x$ : + puis − ; produit : − + − ; on veut $\\geq0$ : $\\mathcal S=[-2;2]$.</p>"
   },
   {
    "niveau": "Facile",
    "enonce": "<p>1) Donne le coefficient directeur, l'ordonnée à l'origine et un vecteur directeur de $y=-3x+5$. 2) Donne un vecteur directeur de la droite $x=-6$.</p>",
    "aide": "Vecteur directeur de y = mx + p : (1 ; m).",
    "correction": "<p>1) $m=-3$, $p=5$, $\\vec u\\begin{pmatrix}1\\\\-3\\end{pmatrix}$ (ou $\\begin{pmatrix}-1\\\\3\\end{pmatrix}$). 2) Droite verticale : $\\begin{pmatrix}0\\\\1\\end{pmatrix}$ ; elle n'a ni pente ni ordonnée à l'origine.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Détermine l'équation de la droite $(AB)$ dans chaque cas : a) $A(1;2)$, $B(4;8)$ ; b) $A(-2;5)$, $B(-2;1)$ ; c) $A(-1;4)$, $B(3;-2)$.</p>",
    "aide": "Regarde d'abord si les abscisses sont égales. Sinon : m puis p.",
    "correction": "<p>a) $m=\\dfrac{8-2}{4-1}=2$ ; $2=2\\times1+p \\Rightarrow p=0$ : <strong>$y=2x$</strong>.<br>b) Même abscisse $-2$ : droite verticale <strong>$x=-2$</strong>.<br>c) $m=\\dfrac{-2-4}{3-(-1)}=\\dfrac{-6}{4}=-\\dfrac32$ ; $4=-\\dfrac32\\times(-1)+p \\Rightarrow p=\\dfrac52$ : <strong>$y=-\\dfrac32x+\\dfrac52$</strong> (vérif avec $B$ : $-\\tfrac92+\\tfrac52=-2$ ✓).</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Trouve l'équation de chaque droite : a) passe par $(0;2)$ et $(4;3)$ ; b) passe par $(0;-1)$ et $(3;1)$ ; c) horizontale passant par $(0;-2{,}5)$ ; d) passe par $(0;\\tfrac{10}{3})$ et $(4;2)$ ; e) verticale passant par $(-3;0)$.</p>",
    "aide": "C'est l'exemple 10 de ta feuille, refait par le calcul.",
    "correction": "<p>a) $m=\\tfrac14$ : $y=\\tfrac14x+2$. b) $m=\\tfrac23$ : $y=\\tfrac23x-1$. c) $y=-2{,}5$. d) $m=\\dfrac{2-\\frac{10}3}{4}=-\\dfrac13$ : $y=-\\dfrac13x+\\dfrac{10}3$. e) $x=-3$.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Le point $Z(2;0{,}3)$ appartient-il à la droite $d_3 : y=\\tfrac23x-1$ ? Et $M(6;3)$ ?</p>",
    "aide": "Remplace x par l'abscisse et compare avec l'ordonnée.",
    "correction": "<p>Pour $Z$ : $\\tfrac23\\times2-1=\\tfrac13\\approx0{,}333\\neq0{,}3$ → <strong>non</strong>. Pour $M$ : $\\tfrac23\\times6-1=3$ → <strong>oui</strong>.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Place et trace : $d_6 : y=-2x+1$ ; $d_7 : y=0{,}5x+2$ ; $d_8 : y=\\tfrac34x-2$ ; $d_9 : x=-2$ ; $d_{10} : y=-\\tfrac13x-2$. Donne deux points faciles à placer pour chacune.</p>",
    "aide": "Un point avec x = 0, un autre avec x = un nombre qui évite les fractions.",
    "correction": "<p>$d_6$ : $(0;1)$ et $(1;-1)$. $d_7$ : $(0;2)$ et $(2;3)$. $d_8$ : $(0;-2)$ et $(4;1)$. $d_9$ : verticale passant par $(-2;0)$. $d_{10}$ : $(0;-2)$ et $(3;-3)$.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Étudie la position relative de : a) $y=2x+5$ et $y=5x+2$ ; b) $y=3x-1$ et $y=3x+4$ ; c) $y=-x+2$ et $2y=-2x+4$. Pour a), donne le point d'intersection.</p>",
    "aide": "Compare les pentes, puis les ordonnées à l'origine. Pour c), mets la 2ᵉ équation sous la forme y = mx + p.",
    "correction": "<p>a) $2\\neq5$ : sécantes. $2x+5=5x+2 \\Rightarrow x=1$, $y=7$ : <strong>$(1;7)$</strong>.<br>b) Même pente 3, $p$ différents : <strong>strictement parallèles</strong>.<br>c) $2y=-2x+4 \\Rightarrow y=-x+2$ : même $m$ et même $p$ → <strong>confondues</strong>.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Détermine la droite parallèle à $d : y=3x-1$ passant par $A(5;6)$.</p>",
    "aide": "Parallèle : même pente. Puis p avec les coordonnées de A.",
    "correction": "<p>$y=3x+b$ ; $6=15+b \\Rightarrow b=-9$. Équation : <strong>$y=3x-9$</strong>.</p>"
   },
   {
    "niveau": "Difficile",
    "enonce": "<p>Pour quelle valeur de $m$ les droites $y=(m+1)x+3$ et $y=(2m-3)x-1$ sont-elles parallèles ? Sont-elles alors confondues ?</p>",
    "aide": "Parallèles ⇔ mêmes pentes : écris une équation en m.",
    "correction": "<p>$m+1=2m-3 \\Rightarrow m=4$. Les pentes valent alors $5$ ; les ordonnées à l'origine $3\\neq-1$ : droites <strong>strictement parallèles</strong>.</p>"
   },
   {
    "niveau": "Difficile",
    "enonce": "<p>Une salle de sport propose : formule A = 15 € d'abonnement + 0,50 € par séance ; formule B = 2 € par séance, sans abonnement. 1) Écris le prix $f(x)$ (A) et $g(x)$ (B) pour $x$ séances. 2) À partir de combien de séances A est-elle plus avantageuse ?</p>",
    "aide": "Cherche quand f(x) = g(x), puis résous f(x) < g(x).",
    "correction": "<p>1) $f(x)=0{,}5x+15$ ; $g(x)=2x$. 2) $f(x)&lt;g(x) \\iff 15&lt;1{,}5x \\iff x&gt;10$. À 10 séances, les deux prix sont égaux (20 €) ; <strong>à partir de 11 séances A est plus avantageuse</strong>. C'est aussi l'abscisse du point d'intersection des deux droites.</p>"
   },
   {
    "niveau": "Difficile",
    "enonce": "<p>Une droite passe par $A(2;-1)$ et a pour coefficient directeur $-3$. Donne son équation puis le point où elle coupe l'axe des abscisses.</p>",
    "aide": "Remplace dans y = −3x + p les coordonnées de A. Axe des abscisses : y = 0.",
    "correction": "<p>$-1=-3\\times2+p \\Rightarrow p=5$ : $y=-3x+5$. $y=0 \\Rightarrow x=\\dfrac53$ : point $\\left(\\dfrac53;0\\right)$.</p>"
   },
   {
    "niveau": "Difficile",
    "enonce": "<p><strong>ÉVAL BLANCHE (20 pts, 40 min, sans notes).</strong><br><strong>Ex. A (5 pts)</strong> $f$ est affine avec $f(2)=7$ et $f(6)=-1$. Détermine $f$, son sens de variation, la valeur qui l'annule et $f(10)$.<br><strong>Ex. B (5 pts)</strong> Résous $(3x-6)(4-x)&gt;0$ avec un tableau de signes.<br><strong>Ex. C (5 pts)</strong> $A(-1;3)$, $B(2;-3)$, $C(0;1)$. Détermine l'équation de $(AB)$. $C$ appartient-il à $(AB)$ ? Équation de la parallèle à $(AB)$ passant par $D(1;5)$.<br><strong>Ex. D (5 pts)</strong> Taxi : 3 € de prise en charge + 1,20 € par km ($f$). Une autre compagnie : 1 € + 1,50 € par km ($g$). Prix d'un trajet de 15 km chez le 1ᵉʳ ? Quelle distance pour 30 € ? À partir de quelle distance le 1ᵉʳ est-il moins cher ?</p>",
    "aide": "Fais-la comme en vrai : chrono, sans regarder le cours, puis corrige.",
    "correction": "<p><strong>Ex. A.</strong> $m=\\dfrac{-1-7}{6-2}=-2$ ; $7=-4+p \\Rightarrow p=11$ : $f(x)=-2x+11$ (2 pts). Décroissante car $m&lt;0$ (1 pt). $f(x)=0 \\Rightarrow x=\\dfrac{11}2$ (1 pt). $f(10)=-9$ (1 pt).<br><strong>Ex. B.</strong> Racines $2$ et $4$. $3x-6$ : − puis + ; $4-x$ : + puis − ; produit : − + −. On veut $&gt;0$ : $\\mathcal S=]2;4[$ (crochets ouverts car $&gt;$ strict). Test $x=3$ : $3\\times1=3&gt;0$ ✓.<br><strong>Ex. C.</strong> $m=\\dfrac{-3-3}{2+1}=-2$ ; $3=2+p \\Rightarrow p=1$ : $(AB) : y=-2x+1$. Pour $C$ : $-2\\times0+1=1$ ✓ donc $C\\in(AB)$ (les 3 points sont alignés). Parallèle par $D$ : $y=-2x+b$, $5=-2+b \\Rightarrow b=7$ : $y=-2x+7$.<br><strong>Ex. D.</strong> $f(x)=1{,}2x+3$ ; $f(15)=21$ €. $1{,}2x+3=30 \\Rightarrow x=22{,}5$ km. $f(x)&lt;g(x) \\iff 1{,}2x+3&lt;1{,}5x+1 \\iff 2&lt;0{,}3x \\iff x&gt;\\dfrac{20}3\\approx6{,}67$ km : le 1ᵉʳ taxi est moins cher <strong>au-delà de 6,67 km</strong>.</p>"
   }
  ],
  "flashcards": [
   {
    "q": "Fonction affine — définition",
    "a": "f(x) = mx + p, avec m et p réels. Sa courbe est une droite."
   },
   {
    "q": "Que représentent m et p dans f(x) = mx + p ?",
    "a": "m = coefficient directeur (pente) ; p = ordonnée à l'origine (valeur de f(0))."
   },
   {
    "q": "Fonction linéaire / constante",
    "a": "Linéaire : p = 0 (f(x) = mx, droite par l'origine). Constante : m = 0 (f(x) = p, droite horizontale)."
   },
   {
    "q": "Taux d'accroissement d'une fonction affine",
    "a": "(f(x₂) − f(x₁)) / (x₂ − x₁) = m, pour tous x₁ ≠ x₂."
   },
   {
    "q": "Pourquoi le taux d'accroissement vaut m ?",
    "a": "Le p s'annule dans la soustraction, il reste m(x₂ − x₁)/(x₂ − x₁) = m."
   },
   {
    "q": "Comment déterminer une fonction affine connaissant deux valeurs ?",
    "a": "1) m = (f(x₂) − f(x₁))/(x₂ − x₁). 2) On remplace m, x et f(x) d'un point dans mx + p pour trouver p."
   },
   {
    "q": "Sens de variation d'une fonction affine",
    "a": "m > 0 : strictement croissante. m < 0 : strictement décroissante. m = 0 : constante."
   },
   {
    "q": "Pour quelle valeur de x a-t-on mx + p = 0 ?",
    "a": "x = −p/m (si m ≠ 0)."
   },
   {
    "q": "Signe de mx + p si m > 0",
    "a": "Négatif avant −p/m, nul en −p/m, positif après."
   },
   {
    "q": "Signe de mx + p si m < 0",
    "a": "Positif avant −p/m, nul en −p/m, négatif après."
   },
   {
    "q": "Règle de mémoire pour le signe de mx + p",
    "a": "Du signe de m après la racine, du signe opposé avant."
   },
   {
    "q": "Étapes pour résoudre (ax+b)(cx+d) ≤ 0",
    "a": "Racines de chaque facteur → tableau (une ligne par facteur + une pour le produit) → règle des signes → lire les intervalles qui conviennent."
   },
   {
    "q": "Quand utilise-t-on des crochets fermés dans une solution ?",
    "a": "Quand l'inégalité est large (≤ ou ≥) : les racines sont solutions. Crochets ouverts pour < ou >."
   },
   {
    "q": "Que faire quand on multiplie/divise une inégalité par un négatif ?",
    "a": "On change le sens de l'inégalité."
   },
   {
    "q": "Solution de (2x − 5)(7 − x) ≤ 0",
    "a": "]−∞ ; 5/2] ∪ [7 ; +∞["
   },
   {
    "q": "Équation réduite d'une droite non verticale",
    "a": "y = mx + p."
   },
   {
    "q": "Équation d'une droite verticale",
    "a": "x = k. Elle n'a ni pente ni ordonnée à l'origine."
   },
   {
    "q": "Équation d'une droite horizontale",
    "a": "y = c (pente nulle)."
   },
   {
    "q": "Vecteur directeur de y = mx + p",
    "a": "(1 ; m), ou tout multiple non nul de ce vecteur."
   },
   {
    "q": "Vecteur directeur d'une droite verticale x = k",
    "a": "(0 ; 1)."
   },
   {
    "q": "Formule de la pente avec deux points",
    "a": "m = (y_B − y_A)/(x_B − x_A) = Δy/Δx (même ordre en haut et en bas)."
   },
   {
    "q": "Si x_A = x_B = k, quelle est la droite (AB) ?",
    "a": "La droite verticale x = k (pas de pente)."
   },
   {
    "q": "Méthode : équation de (AB) si x_A ≠ x_B",
    "a": "Calculer m = Δy/Δx, puis trouver p avec les coordonnées de A (ou de B) dans y = mx + p."
   },
   {
    "q": "Comment lire l'équation d'une droite sur un graphique ?",
    "a": "Lire p (intersection avec l'axe des ordonnées) puis calculer m avec deux points lisibles."
   },
   {
    "q": "Un point appartient-il à une droite ?",
    "a": "On remplace x par son abscisse : si on obtient son ordonnée, oui ; sinon, non."
   },
   {
    "q": "Deux méthodes pour tracer y = mx + p",
    "a": "1) Calculer deux points et les relier. 2) Placer (0 ; p) puis avancer de 1 et monter de m."
   },
   {
    "q": "Droites parallèles (équations réduites)",
    "a": "y = mx + p et y = m'x + p' sont parallèles ⇔ m = m'."
   },
   {
    "q": "Droites confondues",
    "a": "Mêmes pentes ET mêmes ordonnées à l'origine (m = m' et p = p')."
   },
   {
    "q": "Droites sécantes",
    "a": "Pentes différentes (m ≠ m') : un seul point commun."
   },
   {
    "q": "Comment trouver le point d'intersection de deux droites ?",
    "a": "Résoudre le système : égaler les deux expressions de y, trouver x, puis calculer y."
   },
   {
    "q": "Intersection de y = 2x + 5 et y = 5x + 2",
    "a": "2x + 5 = 5x + 2 ⇒ x = 1, y = 7 : point (1 ; 7)."
   },
   {
    "q": "Parallèle à y = 3x − 1 passant par A(5 ; 6)",
    "a": "Même pente : y = 3x + b ; 6 = 15 + b ⇒ b = −9 ; y = 3x − 9."
   },
   {
    "q": "Interprétation d'une pente dans un problème",
    "a": "C'est la variation de la grandeur de sortie pour 1 unité d'entrée (ex. +60 habitants/an, −0,055 L/km)."
   },
   {
    "q": "Si ax + by + c = 0 avec b ≠ 0, que valent m et p ?",
    "a": "m = −a/b et p = −c/b. Vecteur directeur (−b ; a). Si b = 0 : droite verticale."
   },
   {
    "q": "Piège classique sur la pente",
    "a": "Ne pas inverser Δx et Δy, et garder le même ordre des points en haut et en bas."
   },
   {
    "q": "Fonction affine : combien de points suffisent pour la tracer ?",
    "a": "Deux points."
   },
   {
    "q": "Prix = fixe + variable : quelle fonction ?",
    "a": "Fonction affine f(x) = (prix unitaire)·x + (partie fixe)."
   }
  ]
 },
 "Automatismes — calcul rapide": {
  "cours": "<div class=\"attention-box\"><strong>Les automatismes</strong> sont des questions courtes, <mark>sans calculatrice</mark> si possible, posées en début d'évaluation : pourcentages, fractions, puissances, calcul littéral, équations, conversions, lecture de graphique. Le secret : connaître 10 réflexes et les répéter. Chaque réflexe ci-dessous a son exemple, puis un entraînement dans les exercices et les flashcards.</div>\n\n<h3>1. Pourcentages : le coefficient multiplicateur</h3>\n<div class=\"formula-box\">Augmenter de $t\\,\\%$ : multiplier par $1+\\dfrac{t}{100}$. &nbsp; Diminuer de $t\\,\\%$ : multiplier par $1-\\dfrac{t}{100}$.</div>\n<p>Ex : −15 % sur 80 € : $80\\times0{,}85 = 68$ €. +30 % : $\\times1{,}3$.</p>\n<ul>\n<li><strong>Pourcentage d'un nombre</strong> : $30\\,\\%$ de $250$ = $0{,}30\\times250 = 75$.</li>\n<li><strong>Taux d'évolution</strong> : $\\dfrac{\\text{valeur finale}-\\text{valeur initiale}}{\\text{valeur initiale}}$. De 50 à 65 : $\\dfrac{15}{50}=0{,}3=+30\\,\\%$.</li>\n<li><strong>Évolutions successives</strong> : on <mark>multiplie</mark> les coefficients (on n'additionne pas les pourcentages !). +20 % puis −20 % : $1{,}2\\times0{,}8=0{,}96$, soit <strong>−4 %</strong>.</li>\n<li><strong>Évolution réciproque</strong> : pour revenir au départ on divise par le coefficient. Après +25 %, prix 150 € : avant $=150/1{,}25=120$ €.</li>\n</ul>\n\n<h3>2. Proportionnalité</h3>\n<p>Produit en croix ou coefficient : 240 km pour 14,4 L → $\\dfrac{14{,}4}{240}=0{,}06$ L/km = <strong>6 L/100 km</strong> ; pour 350 km : $0{,}06\\times350=21$ L.</p>\n\n<h3>3. Fractions</h3>\n<div class=\"formula-box\">$\\dfrac ab+\\dfrac cd=\\dfrac{ad+bc}{bd}$ &nbsp; $\\dfrac ab\\times\\dfrac cd=\\dfrac{ac}{bd}$ &nbsp; $\\dfrac ab\\div\\dfrac cd=\\dfrac ab\\times\\dfrac dc$</div>\n<p>Ex : $\\dfrac23+\\dfrac34=\\dfrac{8+9}{12}=\\dfrac{17}{12}$ ; $\\dfrac56\\div\\dfrac{10}9=\\dfrac56\\times\\dfrac9{10}=\\dfrac{45}{60}=\\dfrac34$.</p>\n\n<h3>4. Puissances</h3>\n<div class=\"formula-box\">$a^m\\times a^n=a^{m+n}$ &nbsp; $\\dfrac{a^m}{a^n}=a^{m-n}$ &nbsp; $(a^m)^n=a^{mn}$ &nbsp; $a^0=1$ &nbsp; $a^{-n}=\\dfrac1{a^n}$</div>\n<p>Ex : $2^3\\times2^4=2^7=128$ ; $10^3\\times10^{-5}=10^{-2}$ ; $4^{-1}=\\dfrac14$. Racines : $\\sqrt{50}=\\sqrt{25\\times2}=5\\sqrt2$ ; $(\\sqrt3)^2=3$.</p>\n\n<h3>5. Calcul littéral</h3>\n<div class=\"formula-box\">$(a+b)^2=a^2+2ab+b^2$ &nbsp; $(a-b)^2=a^2-2ab+b^2$ &nbsp; $(a-b)(a+b)=a^2-b^2$</div>\n<p>Ex : $(x+3)^2=x^2+6x+9$ ; $(2x-1)(2x+1)=4x^2-1$. Factoriser : $x^2-25=(x-5)(x+5)$ ; $3x^2-6x=3x(x-2)$.</p>\n<div class=\"attention-box\">$(a+b)^2\\neq a^2+b^2$ : il manque le double produit $2ab$ !</div>\n\n<h3>6. Équations et inéquations du 1ᵉʳ degré</h3>\n<p>On isole $x$ en faisant la même opération des deux côtés. $3x+7=2x-5 \\Rightarrow x=-12$. $5(x-2)=3x+4 \\Rightarrow 2x=14 \\Rightarrow x=7$. Inéquation : si on divise par un <strong>négatif</strong>, on change le sens.</p>\n\n<h3>7. Conversions, vitesses, moyennes</h3>\n<ul>\n<li>$\\text{km/h}\\to\\text{m/s}$ : on <mark>divise par 3,6</mark> (72 km/h = 20 m/s) ; l'inverse : $\\times3{,}6$.</li>\n<li>$v=\\dfrac dt$ ; $d=v\\times t$ ; $t=\\dfrac dv$ (unités cohérentes !). 150 km en 1 h 30 : $\\dfrac{150}{1{,}5}=100$ km/h. 3 h 15 min = 3,25 h.</li>\n<li>$1\\ \\text{m}^3=1\\,000$ L ; 2,5 m³ = 2 500 L.</li>\n<li><strong>Moyenne pondérée</strong> : $\\dfrac{\\sum \\text{note}\\times\\text{coef}}{\\sum\\text{coef}}$.</li>\n</ul>\n\n<h3>8. Fonction affine : le réflexe</h3>\n<p>Dans un énoncé « prix fixe + prix à l'unité », c'est $f(x)=mx+p$. Pour la pente : $\\Delta y/\\Delta x$ (voir le chapitre « Fonctions affines & droites »).</p>",
  "exercices": [
   {
    "niveau": "Facile",
    "enonce": "<p>Un article coûte 80 € et subit une baisse de 15 %. Nouveau prix ? Quel est le coefficient multiplicateur ?</p>",
    "aide": "Baisse de t % : × (1 − t/100).",
    "correction": "<p>Coefficient $0{,}85$ ; prix $=80\\times0{,}85=\\mathbf{68}$ €.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Un prix augmente de 20 % puis baisse de 20 %. Quelle est l'évolution globale ?</p>",
    "aide": "On multiplie les coefficients, on n'additionne pas les pourcentages.",
    "correction": "<p>$1{,}2\\times0{,}8=0{,}96$ : baisse globale de <strong>4 %</strong> (et pas 0 %).</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Après une hausse de 25 %, un objet coûte 150 €. Quel était son prix initial ?</p>",
    "aide": "Pour revenir en arrière, on divise par le coefficient.",
    "correction": "<p>$150\\div1{,}25=\\mathbf{120}$ €. (Ce n'est pas $150-25\\,\\%$ de 150 !)</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Deux hausses successives de 10 %. Quelle hausse globale ?</p>",
    "aide": "Coefficients 1,1 × 1,1.",
    "correction": "<p>$1{,}1\\times1{,}1=1{,}21$ : <strong>+21 %</strong>.</p>"
   },
   {
    "niveau": "Facile",
    "enonce": "<p>Une voiture a parcouru 240 km avec 14,4 L. Consommation aux 100 km ? Combien de litres pour 350 km ?</p>",
    "aide": "Proportionnalité : litres par km.",
    "correction": "<p>$\\dfrac{14{,}4}{240}=0{,}06$ L/km, soit <strong>6 L/100 km</strong> ; pour 350 km : $0{,}06\\times350=\\mathbf{21}$ L.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Calcule : a) $\\dfrac23+\\dfrac34$ ; b) $\\dfrac56\\div\\dfrac{10}9$ ; c) $\\dfrac12-\\dfrac13$.</p>",
    "aide": "Dénominateur commun pour + et − ; inverser pour ÷.",
    "correction": "<p>a) $\\dfrac{17}{12}$ ; b) $\\dfrac56\\times\\dfrac9{10}=\\dfrac34$ ; c) $\\dfrac16$.</p>"
   },
   {
    "niveau": "Facile",
    "enonce": "<p>Calcule sans calculatrice : $2^3\\times2^4$ ; $(3^2)^3$ ; $10^5\\times10^{-2}$ ; $5^0$ ; $4^{-1}$ ; $\\sqrt{50}$.</p>",
    "aide": "Règles sur les exposants.",
    "correction": "<p>$2^7=128$ ; $3^6=729$ ; $10^3$ ; $1$ ; $\\dfrac14$ ; $5\\sqrt2$.</p>"
   },
   {
    "niveau": "Facile",
    "enonce": "<p>Convertis : 72 km/h en m/s ; 3 h 15 min en heures ; 2,5 m³ en litres.</p>",
    "aide": "Divise par 3,6 pour km/h → m/s.",
    "correction": "<p>$72\\div3{,}6=\\mathbf{20}$ m/s ; $3+\\dfrac{15}{60}=\\mathbf{3{,}25}$ h ; $\\mathbf{2\\,500}$ L.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Développe $(x+3)^2$ et $(2x-1)(2x+1)$. Factorise $x^2-25$ et $3x^2-6x$.</p>",
    "aide": "Identités remarquables ; facteur commun.",
    "correction": "<p>$x^2+6x+9$ ; $4x^2-1$ ; $(x-5)(x+5)$ ; $3x(x-2)$.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Résous : a) $3x+7=2x-5$ ; b) $5(x-2)=3x+4$ ; c) $\\dfrac x4=\\dfrac32$ ; d) $-2x+1\\leq7$.</p>",
    "aide": "Isole x. Attention au sens de l'inégalité en d).",
    "correction": "<p>a) $x=-12$ ; b) $5x-10=3x+4 \\Rightarrow x=7$ ; c) $x=6$ ; d) $-2x\\leq6 \\Rightarrow x\\geq-3$ (sens changé).</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p>Notes : 12 (coef 2), 8 (coef 1), 15 (coef 3). Moyenne pondérée ? Une voiture fait 150 km en 1 h 30 : vitesse ? Distance à 90 km/h pendant 40 min ?</p>",
    "aide": "Somme des note×coef ÷ somme des coefs.",
    "correction": "<p>$\\dfrac{24+8+45}{6}=\\dfrac{77}6\\approx12{,}83$ ; $\\dfrac{150}{1{,}5}=100$ km/h ; $90\\times\\dfrac{40}{60}=\\mathbf{60}$ km.</p>"
   },
   {
    "niveau": "Moyen",
    "enonce": "<p><strong>MINI-ÉVAL (10 questions, 10 min, sans calculatrice).</strong> 1) 30 % de 250 ? 2) 60 € après −25 % ? 3) $\\tfrac35$ en % ? 4) $0{,}4\\times0{,}5$ ? 5) $2x+3=11$ ? 6) $(x+1)^2$ ? 7) $10^3\\times10^{-5}$ ? 8) 36 km/h en m/s ? 9) $\\tfrac12+\\tfrac13$ ? 10) Évolution de 50 à 65 ?</p>",
    "aide": "Chronomètre-toi et corrige ensuite.",
    "correction": "<p>1) $75$ ; 2) $45$ € ; 3) $60\\,\\%$ ; 4) $0{,}2$ ; 5) $x=4$ ; 6) $x^2+2x+1$ ; 7) $10^{-2}$ ; 8) $10$ m/s ; 9) $\\tfrac56$ ; 10) $\\dfrac{15}{50}=+30\\,\\%$.</p>"
   }
  ],
  "flashcards": [
   {
    "q": "Coefficient multiplicateur d'une hausse de t %",
    "a": "1 + t/100 (ex. +15 % → ×1,15)."
   },
   {
    "q": "Coefficient multiplicateur d'une baisse de t %",
    "a": "1 − t/100 (ex. −15 % → ×0,85)."
   },
   {
    "q": "Calculer p % d'un nombre N",
    "a": "N × p/100 (ex. 30 % de 250 = 0,30 × 250 = 75)."
   },
   {
    "q": "Taux d'évolution",
    "a": "(valeur finale − valeur initiale) / valeur initiale."
   },
   {
    "q": "Évolutions successives",
    "a": "On multiplie les coefficients multiplicateurs (jamais on n'additionne les pourcentages)."
   },
   {
    "q": "+20 % puis −20 %, bilan ?",
    "a": "1,2 × 0,8 = 0,96 : −4 %."
   },
   {
    "q": "Deux hausses de 10 % à la suite",
    "a": "1,1 × 1,1 = 1,21 : +21 %."
   },
   {
    "q": "Évolution réciproque",
    "a": "Pour revenir à la valeur de départ, on divise par le coefficient multiplicateur."
   },
   {
    "q": "Addition de fractions",
    "a": "a/b + c/d = (ad + bc)/(bd) (dénominateur commun)."
   },
   {
    "q": "Division de fractions",
    "a": "a/b ÷ c/d = a/b × d/c."
   },
   {
    "q": "a^m × a^n",
    "a": "a^(m+n)"
   },
   {
    "q": "a^m / a^n",
    "a": "a^(m−n)"
   },
   {
    "q": "(a^m)^n",
    "a": "a^(mn)"
   },
   {
    "q": "a⁰ et a^(−n)",
    "a": "a⁰ = 1 ; a^(−n) = 1/aⁿ."
   },
   {
    "q": "Simplifier √50",
    "a": "√(25×2) = 5√2."
   },
   {
    "q": "(a + b)²",
    "a": "a² + 2ab + b² (n'oublie pas le double produit)."
   },
   {
    "q": "(a − b)²",
    "a": "a² − 2ab + b²."
   },
   {
    "q": "(a − b)(a + b)",
    "a": "a² − b²."
   },
   {
    "q": "Factoriser x² − 25",
    "a": "(x − 5)(x + 5)."
   },
   {
    "q": "Factoriser 3x² − 6x",
    "a": "3x(x − 2) (facteur commun)."
   },
   {
    "q": "Résoudre une inéquation en divisant par un négatif",
    "a": "On change le sens de l'inégalité."
   },
   {
    "q": "km/h → m/s",
    "a": "On divise par 3,6 (72 km/h = 20 m/s)."
   },
   {
    "q": "m/s → km/h",
    "a": "On multiplie par 3,6."
   },
   {
    "q": "Vitesse, distance, temps",
    "a": "v = d/t ; d = v × t ; t = d/v (unités cohérentes)."
   },
   {
    "q": "3 h 15 min en heures",
    "a": "3,25 h (15 min = 0,25 h)."
   },
   {
    "q": "1 m³ en litres",
    "a": "1 000 L."
   },
   {
    "q": "Moyenne pondérée",
    "a": "Somme (note × coef) ÷ somme des coefs."
   },
   {
    "q": "Proportionnalité : méthode",
    "a": "Calculer le coefficient (valeur par unité) ou faire un produit en croix."
   },
   {
    "q": "Prix = partie fixe + prix à l'unité",
    "a": "Fonction affine f(x) = mx + p (m = prix unitaire, p = partie fixe)."
   }
  ]
 }
});

/* Chap. 04 — Dérivation (1ʳᵉ partie) */
Object.assign(PREBUILT["Maths"], {
 "Chap. 04 — Dérivation (1ʳᵉ partie) : nombre dérivé & tangente": {
  "cours": "<div class=\"attention-box\"><strong>Ce qui tombera à l'évaluation (Dérivation, 1ʳᵉ partie) :</strong> (1) calculer un <em>taux de variation</em> ; (2) calculer un <em>nombre dérivé</em> avec $\\frac{f(a+h)-f(a)}{h}$ puis $h\\to0$ ; (3) <em>lire</em> $f(a)$ et $f'(a)$ sur un graphique avec ses tangentes ; (4) trouver l'<em>équation d'une tangente</em> ; (5) <em>interpréter</em> un nombre dérivé (vitesse, évolution). Les parties 5 à 7 te donnent les méthodes et les pièges.</div>\n\n<h3>0. Comprendre avant de calculer : 3 idées simples</h3>\n<p><strong>Idée n°1 — vitesse moyenne ou vitesse instantanée ?</strong> Un trajet de 200 km en 2 h, c'est une vitesse <em>moyenne</em> de 100 km/h : c'est un <strong>taux de variation</strong>. Mais à un instant précis, le compteur de ta voiture affiche une autre valeur : la vitesse <em>instantanée</em>. C'est le <strong>nombre dérivé</strong>. On l'obtient en prenant des durées de plus en plus courtes autour de cet instant.</p>\n<p><strong>Idée n°2 — de la sécante à la tangente.</strong> Sur la courbe, on fixe $A$ et on prend un point $M$ de plus en plus proche. La droite $(AM)$ (une <em>sécante</em>) tourne et se rapproche d'une droite limite : la <strong>tangente</strong>. Les pentes des sécantes se rapprochent de la pente de la tangente, qui est le nombre dérivé.</p>\n<svg viewBox=\"0 0 540 235\" role=\"img\" aria-label=\"Des sécantes vers la tangente\" style=\"width:100%;max-width:560px;display:block;margin:12px auto\"><line x1=\"20\" y1=\"215\" x2=\"520\" y2=\"215\" stroke=\"currentColor\" stroke-opacity=\".35\"/><polyline points=\"30.0,215.0 38.5,214.9 47.0,214.7 55.5,214.3 64.0,213.7 72.5,213.0 81.0,212.1 89.5,211.1 98.0,209.9 106.5,208.5 115.0,207.0 123.5,205.3 132.0,203.5 140.5,201.5 149.0,199.3 157.5,197.0 166.0,194.5 174.5,191.9 183.0,189.1 191.5,186.1 200.0,183.0 208.5,179.7 217.0,176.3 225.5,172.7 234.0,168.9 242.5,165.0 251.0,160.9 259.5,156.7 268.0,152.3 276.5,147.7 285.0,143.0 293.5,138.1 302.0,133.1 310.5,127.9 319.0,122.5 327.5,117.0 336.0,111.3 344.5,105.5 353.0,99.5 361.5,93.3 370.0,87.0 378.5,80.5 387.0,73.9 395.5,67.1 404.0,60.1 412.5,53.0 421.0,45.7 429.5,38.3 438.0,30.7 446.5,22.9 455.0,15.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><line x1=\"149.0\" y1=\"211.8\" x2=\"429.5\" y2=\"53.4\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><circle cx=\"370.0\" cy=\"87.0\" r=\"4\" fill=\"#94a3b8\"/><line x1=\"149.0\" y1=\"207.0\" x2=\"429.5\" y2=\"75.0\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><circle cx=\"285.0\" cy=\"143.0\" r=\"4\" fill=\"#94a3b8\"/><line x1=\"149.0\" y1=\"204.6\" x2=\"429.5\" y2=\"85.8\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><circle cx=\"242.5\" cy=\"165.0\" r=\"4\" fill=\"#94a3b8\"/><line x1=\"123.5\" y1=\"211.8\" x2=\"429.5\" y2=\"96.6\" stroke=\"#ec4899\" stroke-width=\"2.8\"/><circle cx=\"200\" cy=\"183\" r=\"5.5\" fill=\"#6366f1\"/><text x=\"192\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" fill=\"currentColor\">A</text><text x=\"376\" y=\"79\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"500\" fill=\"currentColor\">h = 2</text><text x=\"291\" y=\"133.0\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"500\" fill=\"currentColor\">h = 1</text><text x=\"246.5\" y=\"153.0\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"500\" fill=\"currentColor\">h = 0,5</text><text x=\"445\" y=\"66\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"500\" fill=\"currentColor\">pente 1,5</text><text x=\"445\" y=\"98\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"500\" fill=\"currentColor\">pente 1,25</text><text x=\"448\" y=\"127\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"500\" fill=\"currentColor\">pente 1,125</text><text x=\"450\" y=\"153\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#ec4899\">tangente</text><text x=\"450\" y=\"168\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#ec4899\">pente f′(a) = 1</text></svg>\n<p><strong>Idée n°3 — le zoom.</strong> Regarde une courbe lisse avec un énorme zoom autour de $A$ : elle ressemble à une droite. Cette droite, c'est la tangente : la meilleure approximation de la courbe par une droite, tout près de $A$.</p>\n\n<h3>1. Taux de variation entre $a$ et $b$</h3>\n<div class=\"formula-box\">$a\\neq b$ dans $I$ : $\\dfrac{\\Delta y}{\\Delta x}=\\dfrac{f(b)-f(a)}{b-a}$</div>\n<p><strong>Exemple 1.</strong> $f(t)=5t^2$ entre 4 et 5 : $\\dfrac{f(5)-f(4)}{5-4}=\\dfrac{125-80}{1}=45$.<br>\n<strong>Interprétation.</strong> Si $f$ est une distance en fonction du temps, le taux de variation est une <strong>vitesse moyenne</strong> (ici 45 m/s entre 4 s et 5 s).<br>\n<strong>Graphiquement.</strong> C'est le <strong>coefficient directeur de la droite $(AB)$</strong> qui coupe la courbe en $A(a;f(a))$ et $B(b;f(b))$.</p>\n\n<h3>2. Nombre dérivé de $f$ en $a$</h3>\n<p>On note $h=b-a$, donc $b=a+h$. Le taux d'accroissement entre $a$ et $a+h$ est $\\dfrac{f(a+h)-f(a)}{h}$.</p>\n<p><strong>Exemple 2.</strong> $f(t)=5t^2$ entre 4 et $4+h$ :<br>\n$\\dfrac{f(4+h)-f(4)}{h}=\\dfrac{5(4+h)^2-5\\times4^2}{h}=\\dfrac{5(16+8h+h^2)-80}{h}=\\dfrac{40h+5h^2}{h}=40+5h$.<br>\nQuand $h$ se rapproche de 0, $40+5h$ se rapproche de <strong>40</strong>. Le nombre dérivé est $f'(4)=40$ (vitesse instantanée : 40 m/s à $t=4$).</p>\n<table><tr><th>$h$</th><th>0,5</th><th>0,2</th><th>0,1</th><th>0,01</th><th>0,001</th><th>→ 0</th></tr>\n<tr><td>vitesse moyenne entre 4 et $4+h$</td><td>42,5</td><td>41</td><td>40,5</td><td>40,05</td><td>40,005</td><td><strong>40</strong></td></tr></table>\n<div class=\"formula-box\"><strong>Définition.</strong> $f$ est <strong>dérivable en $a$</strong> si, quand $h\\to0$, $\\dfrac{f(a+h)-f(a)}{h}$ se rapproche d'un réel $\\ell$. Ce réel est le <strong>nombre dérivé</strong> noté $f'(a)$ :<br>$\\dfrac{f(a+h)-f(a)}{h}\\xrightarrow[h\\to0]{}f'(a)$. (« tend vers $f'(a)$ lorsque $h$ tend vers 0 »)</div>\n<div class=\"retenir-box\"><strong>Méthode — calculer $f'(a)$ en 3 étapes.</strong><br>① Écrire $\\dfrac{f(a+h)-f(a)}{h}$ avec la vraie fonction.<br>② <strong>Développer et simplifier</strong> jusqu'à ce que le $h$ du dénominateur disparaisse (on met $h$ en facteur au numérateur).<br>③ Faire tendre $h$ vers 0 dans le résultat simplifié (les termes qui contiennent encore $h$ disparaissent).<br><em>Exemple 3 :</em> $f(x)=x^2$, $a=1$ : $\\dfrac{(1+h)^2-1}{h}=\\dfrac{1+2h+h^2-1}{h}=\\dfrac{2h+h^2}{h}=2+h\\to2$. Donc $f'(1)=2$.<br><em>On ne remplace jamais $h$ par 0 avant de simplifier</em> : on obtiendrait $\\frac00$.</div>\n<p><strong>Ce que la méthode donne pour $x^2$ :</strong> en 1 → 2 ; en 2 → $\\frac{(2+h)^2-4}{h}=4+h\\to4$ ; en 3 → $\\frac{(3+h)^2-9}{h}=6+h\\to6$. On devine $f'(a)=2a$. Pour $f(t)=5t^2$, le TP donne $f'(t)=10t$.</p>\n<p><strong>Remarque sur le développement.</strong> $(a+h)^2=a^2+2ah+h^2$ (n'oublie pas le terme du milieu !). Et $(a+h)^3=a^3+3a^2h+3ah^2+h^3$.</p>\n\n<h3>3. La tangente à la courbe en un point</h3>\n<div class=\"formula-box\"><strong>Définition.</strong> $f$ dérivable en $a$. La <strong>tangente</strong> à $\\mathcal{C}_f$ au point $A(a;f(a))$ est la droite qui passe par $A$ et dont le <strong>coefficient directeur est $f'(a)$</strong>.</div>\n<div class=\"retenir-box\"><strong>Méthode — lire $f'(a)$ sur un graphique.</strong> ① Repère le point de la courbe d'abscisse $a$ et sa tangente. ② Prends deux points de la tangente et lis $\\Delta x$ (vers la droite) et $\\Delta y$ (en haut : +, en bas : −). ③ $f'(a)=\\dfrac{\\Delta y}{\\Delta x}$.<br><strong>Cas à reconnaître :</strong> tangente qui monte → $f'(a)>0$ ; qui descend → $f'(a)<0$ ; <strong>horizontale</strong> → $f'(a)=0$.<br><strong>Exemple (courbe ci-dessous).</strong> En $A$ la tangente descend de 2 pour 1 carreau : $f'(0)=-2$ et $f(0)=0$. En $B$ elle est horizontale : $f'(2)=0$, $f(2)=-2$. En $C$ elle monte de 2 pour 1 : $f'(4)=2$, $f(4)=0$.</div>\n<svg viewBox=\"0 0 360 200\" role=\"img\" aria-label=\"Courbe avec trois tangentes\" style=\"width:100%;max-width:420px;display:block;margin:12px auto\"><line x1=\"28\" y1=\"10\" x2=\"28\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"80\" y1=\"10\" x2=\"80\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"132\" y1=\"10\" x2=\"132\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"184\" y1=\"10\" x2=\"184\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"236\" y1=\"10\" x2=\"236\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"288\" y1=\"10\" x2=\"288\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"340\" y1=\"10\" x2=\"340\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"209\" x2=\"345\" y2=\"209\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"171\" x2=\"345\" y2=\"171\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"133\" x2=\"345\" y2=\"133\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"95\" x2=\"345\" y2=\"95\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"57\" x2=\"345\" y2=\"57\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"19\" x2=\"345\" y2=\"19\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"95\" x2=\"345\" y2=\"95\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"80\" y1=\"10\" x2=\"80\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".6\"/><text x=\"132\" y=\"108\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"500\" fill=\"currentColor\">1</text><text x=\"72\" y=\"61\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"500\" fill=\"currentColor\">1</text><polyline points=\"48.8,42.6 51.4,47.5 54.0,52.2 56.6,57.0 59.2,61.6 61.8,66.1 64.4,70.5 67.0,74.8 69.6,79.0 72.2,83.2 74.8,87.2 77.4,91.2 80.0,95.0 82.6,98.8 85.2,102.4 87.8,106.0 90.4,109.4 93.0,112.8 95.6,116.1 98.2,119.3 100.8,122.4 103.4,125.4 106.0,128.2 108.6,131.1 111.2,133.8 113.8,136.4 116.4,138.9 119.0,141.3 121.6,143.6 124.2,145.9 126.8,148.0 129.4,150.1 132.0,152.0 134.6,153.9 137.2,155.6 139.8,157.3 142.4,158.8 145.0,160.3 147.6,161.7 150.2,163.0 152.8,164.2 155.4,165.3 158.0,166.2 160.6,167.2 163.2,168.0 165.8,168.7 168.4,169.3 171.0,169.8 173.6,170.2 176.2,170.6 178.8,170.8 181.4,171.0 184.0,171.0 186.6,171.0 189.2,170.8 191.8,170.6 194.4,170.2 197.0,169.8 199.6,169.3 202.2,168.7 204.8,168.0 207.4,167.2 210.0,166.2 212.6,165.3 215.2,164.2 217.8,163.0 220.4,161.7 223.0,160.3 225.6,158.8 228.2,157.3 230.8,155.6 233.4,153.9 236.0,152.0 238.6,150.1 241.2,148.0 243.8,145.9 246.4,143.6 249.0,141.3 251.6,138.9 254.2,136.4 256.8,133.8 259.4,131.1 262.0,128.2 264.6,125.4 267.2,122.4 269.8,119.3 272.4,116.1 275.0,112.8 277.6,109.4 280.2,106.0 282.8,102.4 285.4,98.8 288.0,95.0 290.6,91.2 293.2,87.2 295.8,83.2 298.4,79.0 301.0,74.8 303.6,70.5 306.2,66.1 308.8,61.6 311.4,57.0 314.0,52.2 316.6,47.5 319.2,42.6 321.8,37.6 324.4,32.5 327.0,27.3 329.6,22.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><line x1=\"33.2\" y1=\"26.6\" x2=\"126.8\" y2=\"163.4\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"80\" cy=\"95.0\" r=\"4.5\" fill=\"#6366f1\"/><text x=\"90\" y=\"87.0\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">A</text><line x1=\"137.2\" y1=\"171.0\" x2=\"230.8\" y2=\"171.0\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"184\" cy=\"171.0\" r=\"4.5\" fill=\"#6366f1\"/><text x=\"194\" y=\"191.0\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">B</text><line x1=\"241.2\" y1=\"163.4\" x2=\"334.8\" y2=\"26.6\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"288\" cy=\"95.0\" r=\"4.5\" fill=\"#6366f1\"/><text x=\"286\" y=\"87.0\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">C</text></svg>\n<h3>4. Équation réduite de la tangente</h3>\n<div class=\"formula-box\">La tangente à $\\mathcal{C}_f$ au point d'abscisse $a$ a pour équation : $\\;y=f'(a)\\,(x-a)+f(a)$.</div>\n<div class=\"retenir-box\"><strong>Méthode en 4 étapes.</strong> ① Noter $a$. ② Calculer $f(a)$. ③ Calculer (ou lire) $f'(a)$. ④ Remplacer dans la formule puis développer pour obtenir $y=mx+p$.<br>\n<strong>Exemple 6.</strong> $f(x)=x^2$. <br>• Au point d'abscisse $a=-2$ : $f(-2)=4$, $f'(-2)=-4$. $y=-4(x+2)+4=-4x-8+4=-4x-4$.<br>• Au point $B(1;1)$ : $f(1)=1$, $f'(1)=2$. $y=2(x-1)+1=2x-2+1=2x-1$.<br><strong>Vérification rapide :</strong> la tangente doit passer par $(a;f(a))$ : $-4(-2)-4=4$ ✓ ; $2\\times1-1=1$ ✓.</div>\n\n<h3>5. À quoi ça sert ? Interpréter un nombre dérivé</h3>\n<ul>\n<li><strong>Vitesse :</strong> $f(t)$ = distance en m, $t$ en s → $f'(t)$ en <strong>m/s</strong> (vitesse instantanée). Tour Eiffel : $f(t)=5t^2$, $f'(t)=10t$, à l'impact ($t\\approx7{,}47$ s) : $f'(7{,}47)=74{,}7$ m/s ≈ 269 km/h.</li>\n<li><strong>Évolution :</strong> $f'(2)=56$ dans l'épidémie → au bout de 2 mois, le nombre de malades augmente d'environ 56 000 par mois.</li>\n<li><strong>Signe :</strong> $f'(a)>0$ : $f$ monte ; $f'(a)<0$ : $f$ descend ; $f'(a)=0$ : tangente horizontale (souvent un maximum ou un minimum).</li>\n</ul>\n\n<h3>6. Quelle méthode pour quelle question ?</h3>\n<table><tr><th>La question…</th><th>Tu fais…</th></tr>\n<tr><td>« taux de variation entre $a$ et $b$ »</td><td>$\\frac{f(b)-f(a)}{b-a}$</td></tr>\n<tr><td>« calculer $f'(a)$ » (avec la formule de $f$)</td><td>$\\frac{f(a+h)-f(a)}{h}$, simplifier, $h\\to0$</td></tr>\n<tr><td>on te <strong>donne</strong> $\\frac{f(a+h)-f(a)}{h}=\\ldots$</td><td>$h\\to0$ dans l'expression donnée</td></tr>\n<tr><td>« lire $f'(a)$ » sur le graphique</td><td>pente de la tangente : $\\Delta y/\\Delta x$</td></tr>\n<tr><td>« équation de la tangente en $a$ »</td><td>$y=f'(a)(x-a)+f(a)$</td></tr>\n<tr><td>« tangente <strong>parallèle</strong> à une droite $y=mx+p$ »</td><td>résoudre $f'(a)=m$</td></tr>\n<tr><td>« tangente horizontale »</td><td>résoudre $f'(a)=0$</td></tr></table>\n\n<h3>7. Les erreurs qui coûtent des points</h3>\n<div class=\"attention-box\">\n① Oublier de <strong>diviser par $h$</strong> ou de simplifier le $h$ avant de faire tendre $h$ vers 0.<br>\n② Mettre $h=0$ tout de suite dans la fraction (résultat $\\frac00$, impossible).<br>\n③ Confondre $f(a)$ (une <em>hauteur</em> sur la courbe) et $f'(a)$ (une <em>pente</em>).<br>\n④ Se tromper dans $(a+h)^2$ : oublier $2ah$.<br>\n⑤ Oublier $(x-a)$ dans l'équation de la tangente, ou mal développer $-4(x+2)$ (attention aux signes).<br>\n⑥ Lire une pente à l'œil : compte les carreaux, avec le signe ($\\Delta y$ négatif si la tangente descend).<br>\n⑦ Écrire « le nombre dérivé est le taux de variation » : c'est la <em>limite</em> des taux quand $h\\to0$.\n</div>\n\n<h3>8. À retenir</h3>\n<div class=\"retenir-box\">Taux de variation : $\\frac{f(b)-f(a)}{b-a}$ · Nombre dérivé : $f'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}$ · $f'(a)$ = pente de la tangente · Tangente : $y=f'(a)(x-a)+f(a)$ · Pour $x^2$ : $f'(a)=2a$ ; pour $5t^2$ : $f'(t)=10t$.</div>\n<div class=\"attention-box\"><strong>Pour la suite (2ᵉ partie du chapitre).</strong> Tu apprendras à dériver <em>sans passer par $h$</em>, avec des règles. Elles sont déjà résumées ci-dessous pour ceux qui veulent prendre de l'avance.</div>\n",
  "flashcards": [
   {
    "q": "Dérivée de xⁿ",
    "a": "n·xⁿ⁻¹",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de √x",
    "a": "1/(2√x), définie sur ]0 ; +∞[",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de 1/x",
    "a": "−1/x²",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de sin x",
    "a": "cos x",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de cos x",
    "a": "−sin x",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de eˣ",
    "a": "eˣ (l'exponentielle est sa propre dérivée)",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de ln x",
    "a": "1/x (pour x > 0)",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Règle du produit (uv)'",
    "a": "u'v + uv'",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Règle du quotient (u/v)'",
    "a": "(u'v − uv') / v²",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée d'une composée (u∘v)'",
    "a": "v' · u'(v). Ex : (e^(2x))' = 2e^(2x)   |   (sin(3x))' = 3cos(3x)",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si f'(x) > 0 sur I",
    "a": "f est strictement CROISSANTE sur I.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si f'(x) < 0 sur I",
    "a": "f est strictement DÉCROISSANTE sur I.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Équation de la tangente en x = a",
    "a": "y = f'(a)(x − a) + f(a)",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de uⁿ (composée)",
    "a": "n·u'·uⁿ⁻¹. Ex : (sin²x)' = 2sinx·cosx",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Nombre dérivé f'(a) : définition",
    "a": "Limite du taux de variation (f(a+h) − f(a))/h quand h tend vers 0. C'est la pente de la tangente en a.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de x²",
    "a": "2x",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de x³",
    "a": "3x²",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée d'une fonction affine ax + b",
    "a": "a (la pente).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de (ax + b)ⁿ",
    "a": "n·a·(ax + b)ⁿ⁻¹. Ex : ((3x + 2)⁴)' = 12(3x + 2)³",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Tangente horizontale en x = a : condition",
    "a": "f'(a) = 0.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "f'(a) = 0 suffit-il pour avoir un extremum en a ?",
    "a": "Non. Il faut aussi que f' change de signe en a. Contre-exemple : x³ en 0.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Méthode pour étudier les variations de f",
    "a": "1. Ensemble de définition. 2. Calculer et factoriser f'. 3. Signe de f'. 4. Tableau de variations.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "(uv)' est-il égal à u'v' ?",
    "a": "Non ! (uv)' = u'v + uv'. Test : (x·x)' = 2x alors que x'·x' = 1.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de k·u (k constante)",
    "a": "k·u'",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée d'une fonction de degré 3 : quelle nature ?",
    "a": "Un trinôme du second degré. On étudie donc son signe avec Δ et les racines.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Taux de variation vs nombre dérivé",
    "a": "Taux de variation : entre deux points distincts a et b (pente de la sécante). Nombre dérivé : limite quand b tend vers a (pente de la tangente).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Taux de variation de f entre a et b",
    "a": "(f(b) − f(a)) / (b − a) = Δy / Δx, avec a ≠ b.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Taux de variation d'une distance en fonction du temps : que représente-t-il ?",
    "a": "Une vitesse moyenne.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Graphiquement, le taux de variation entre a et b est…",
    "a": "Le coefficient directeur de la droite (AB) (la sécante) avec A(a ; f(a)) et B(b ; f(b)).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Que représente h dans (f(a+h) − f(a)) / h ?",
    "a": "L'écart entre a et b : h = b − a, donc b = a + h.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Taux d'accroissement de f entre a et a + h",
    "a": "(f(a + h) − f(a)) / h",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Définition du nombre dérivé f′(a)",
    "a": "La valeur vers laquelle se rapproche (f(a+h) − f(a)) / h quand h se rapproche de 0.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Que signifie « f est dérivable en a » ?",
    "a": "Que (f(a+h) − f(a)) / h se rapproche d'un réel ℓ quand h tend vers 0. Ce réel est f′(a).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Comment se lit « →(h→0) » ?",
    "a": "« tend vers … lorsque h tend vers 0 ».",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Nombre dérivé et vitesse",
    "a": "Si f est une distance en fonction du temps, f′(a) est la vitesse instantanée à l'instant a.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Vitesse moyenne ou instantanée : laquelle correspond au taux de variation ? au nombre dérivé ?",
    "a": "Taux de variation = vitesse moyenne. Nombre dérivé = vitesse instantanée (le « compteur »).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Définition de la tangente à C_f au point A(a ; f(a))",
    "a": "La droite qui passe par A et dont le coefficient directeur est f′(a).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Que vaut le coefficient directeur de la tangente en a ?",
    "a": "f′(a).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "f′(a) > 0 : que fait la courbe près de a ?",
    "a": "Elle monte (la tangente monte).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "f′(a) < 0 : que fait la courbe près de a ?",
    "a": "Elle descend (la tangente descend).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "f′(a) = 0 : que voit-on ?",
    "a": "Une tangente horizontale (souvent un maximum ou un minimum).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Comment lire f′(a) sur un graphique ?",
    "a": "Sur la tangente : f′(a) = Δy / Δx (compter les carreaux, avec le signe).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Équation réduite de la tangente en a",
    "a": "y = f′(a)(x − a) + f(a)",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Méthode pour trouver l'équation d'une tangente (4 étapes)",
    "a": "① noter a ② calculer f(a) ③ calculer f′(a) ④ remplacer dans y = f′(a)(x − a) + f(a) et développer.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Équation de la tangente à x² au point d'abscisse −2",
    "a": "f(−2) = 4, f′(−2) = −4 : y = −4(x + 2) + 4 = −4x − 4.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Équation de la tangente à x² au point B(1 ; 1)",
    "a": "f′(1) = 2 : y = 2(x − 1) + 1 = 2x − 1.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Comment vérifier une équation de tangente ?",
    "a": "Elle doit passer par le point (a ; f(a)) : remplacer x par a doit donner f(a).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Méthode pour calculer f′(a) à la main (3 étapes)",
    "a": "① écrire (f(a+h) − f(a))/h ② développer et simplifier le h ③ faire tendre h vers 0.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Développer (a + h)²",
    "a": "a² + 2ah + h² (ne pas oublier le terme 2ah).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Développer (a + h)³",
    "a": "a³ + 3a²h + 3ah² + h³",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Erreur à éviter : remplacer h par 0 tout de suite",
    "a": "On obtient 0/0 : il faut d'abord simplifier le h, puis faire tendre h vers 0.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Calculer f′(1) pour f(x) = x²",
    "a": "((1+h)² − 1)/h = (2h + h²)/h = 2 + h → 2. Donc f′(1) = 2.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Calculer g′(3) pour g(x) = x²",
    "a": "((3+h)² − 9)/h = 6 + h → 6. Donc g′(3) = 6.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Conjecture pour f(x) = x² : f′(a) = ?",
    "a": "2a (f′(1) = 2, f′(2) = 4, f′(3) = 6).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Tour Eiffel : f(t) = 5t². Que vaut f′(t) ?",
    "a": "10t (vitesse instantanée). Ex. f′(4) = 40 m/s.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Taux d'accroissement de 5t² entre 4 et 4 + h",
    "a": "40 + 5h, qui tend vers 40 quand h → 0 : f′(4) = 40.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si on te donne (f(a+h) − f(a))/h = h² + h − 2, que vaut f′(0) ?",
    "a": "On fait h → 0 : f′(0) = −2.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Comment trouver une tangente parallèle à la droite y = 3x − 2 ?",
    "a": "Résoudre f′(a) = 3 (même coefficient directeur).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Comment trouver où la tangente est horizontale ?",
    "a": "Résoudre f′(a) = 0.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Pente de la droite passant par A(x_A ; y_A) et B(x_B ; y_B)",
    "a": "(y_B − y_A) / (x_B − x_A)",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "La tangente en A passe par B : comment trouver f′(a) ?",
    "a": "f′(a) = pente de la droite (AB) = (y_B − y_A) / (x_B − x_A).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Unité de f′(a) si f est en mètres et t en secondes",
    "a": "Mètres par seconde (m/s).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Convertir des m/s en km/h",
    "a": "Multiplier par 3,6. Ex. 74,7 m/s ≈ 268,9 km/h.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Le nombre dérivé est-il le taux de variation ?",
    "a": "Non : c'est la limite des taux de variation quand h tend vers 0.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "f′(a) = 56 pour un nombre de malades en milliers par mois : interprétation ?",
    "a": "Au bout de a mois, le nombre de malades augmente d'environ 56 000 par mois.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "f(a) et f′(a) : quelle différence ?",
    "a": "f(a) est une hauteur (ordonnée du point de la courbe). f′(a) est une pente (coefficient directeur de la tangente).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   }
  ],
  "exercices": [
   {
    "aide": "Vitesse moyenne = (distance parcourue)/(durée). Pour le taux entre 4 et 4+h, c'est $\\frac{f(4+h)-f(4)}{h}$.",
    "enonce": "<p><strong>TP « Du haut de la Tour Eiffel ».</strong> Une pièce est lâchée du haut de la tour (279 m). Distance parcourue (m) en fonction du temps (s) : $f(t)=5t^2$.<br>1) a. Temps mis pour arriver au sol (arrondi à $10^{-2}$). b. Vitesse moyenne de la chute en m/s puis km/h. Est-ce une bonne estimation de la vitesse à l'impact ?<br>2) a. Montrer que la vitesse moyenne entre $t_1=4$ et $t_2=4{,}5$ est 42,5 m/s. b. Compléter : vitesse moyenne entre 4 et $4+h$ pour $h=0{,}2$ ; $0{,}01$ ; $0{,}001$ ; $0{,}0001$. Vers quelle valeur tend-elle ?<br>3) Déterminer $f'(2)$, $f'(5)$, $f'(6)$, $f'(7)$ puis conjecturer $f'(t_0)$.<br>4) Montrer que $\\frac{f(t_0+h)-f(t_0)}{h}=10t_0+5h$, en déduire $f'(t_0)$ puis la vitesse à l'impact (m/s et km/h).</p>",
    "niveau": "Moyen",
    "correction": "<p>1) a. $5t^2=279$ → $t^2=55{,}8$ → $t=\\sqrt{55{,}8}\\approx7{,}47$ s.<br>b. $v_{moy}=\\frac{279}{7{,}47}\\approx37{,}35$ m/s $\\approx134{,}5$ km/h ($\\times3{,}6$). <strong>Pas une bonne estimation</strong> de la vitesse à l'impact : la pièce accélère, donc elle va plus vite à la fin qu'en moyenne.<br>2) a. $\\frac{f(4{,}5)-f(4)}{0{,}5}=\\frac{101{,}25-80}{0{,}5}=42{,}5$ ✓.<br>b. $h=0{,}2$ : $\\frac{88{,}2-80}{0{,}2}=41$ ; $h=0{,}01$ : $40{,}05$ ; $h=0{,}001$ : $40{,}005$ ; $h=0{,}0001$ : $40{,}0005$. Valeur limite : <strong>40</strong>, donc $f'(4)=40$ m/s.<br>3) $f'(2)=20$, $f'(5)=50$, $f'(6)=60$, $f'(7)=70$ → conjecture $f'(t_0)=10t_0$.<br>4) $\\frac{5(t_0+h)^2-5t_0^2}{h}=\\frac{5t_0^2+10t_0h+5h^2-5t_0^2}{h}=\\frac{10t_0h+5h^2}{h}=10t_0+5h\\to10t_0$. Donc $f'(t)=10t$. À l'impact : $f'(7{,}47)=74{,}7$ m/s $\\approx268{,}9$ km/h (≈ 269). <em>Remarque : la vitesse moyenne (37,35) vaut exactement la moitié de la vitesse finale (74,7), typique d'une accélération constante.</em></p>"
   },
   {
    "aide": "Quand on te donne le taux d'accroissement, il suffit de faire $h\\to0$. Sinon : développer, simplifier, $h\\to0$.",
    "enonce": "<p><strong>Ex 1.</strong> 1) $f$ est définie sur $\\mathbb{R}$ et $\\frac{f(1+h)-f(1)}{h}=h^2+2h+2$. Donner $f'(1)$.<br>2) $g$ est la fonction carré. a. Montrer que $\\frac{g(2+h)-g(2)}{h}=h+4$. Que peut-on en déduire quand $h$ tend vers 0 ? b. Déterminer de la même façon $g'(3)$.</p>",
    "niveau": "Facile",
    "correction": "<p>1) Quand $h\\to0$, $h^2+2h+2\\to2$ donc $f'(1)=2$.<br>2) a. $\\frac{(2+h)^2-2^2}{h}=\\frac{4+4h+h^2-4}{h}=\\frac{4h+h^2}{h}=4+h$ ✓. Quand $h\\to0$ : $4+h\\to4$, donc $g'(2)=4$.<br>b. $\\frac{(3+h)^2-3^2}{h}=\\frac{9+6h+h^2-9}{h}=\\frac{6h+h^2}{h}=6+h\\to6$ donc $g'(3)=6$.</p>"
   },
   {
    "aide": "Sur la tangente, compte $\\Delta y$ pour $\\Delta x=1$ carreau vers la droite.",
    "enonce": "<p><strong>Ex 2 bis — Lecture graphique.</strong> La courbe de $f$ est tracée avec ses tangentes aux points $A$, $B$, $C$ d'abscisses $0$, $2$, $4$ (1 carreau = 1 unité).</p><svg viewBox=\"0 0 360 200\" role=\"img\" aria-label=\"Courbe avec trois tangentes\" style=\"width:100%;max-width:420px;display:block;margin:12px auto\"><line x1=\"28\" y1=\"10\" x2=\"28\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"80\" y1=\"10\" x2=\"80\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"132\" y1=\"10\" x2=\"132\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"184\" y1=\"10\" x2=\"184\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"236\" y1=\"10\" x2=\"236\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"288\" y1=\"10\" x2=\"288\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"340\" y1=\"10\" x2=\"340\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"209\" x2=\"345\" y2=\"209\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"171\" x2=\"345\" y2=\"171\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"133\" x2=\"345\" y2=\"133\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"95\" x2=\"345\" y2=\"95\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"57\" x2=\"345\" y2=\"57\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"19\" x2=\"345\" y2=\"19\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"20\" y1=\"95\" x2=\"345\" y2=\"95\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"80\" y1=\"10\" x2=\"80\" y2=\"185\" stroke=\"currentColor\" stroke-opacity=\".6\"/><text x=\"132\" y=\"108\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"500\" fill=\"currentColor\">1</text><text x=\"72\" y=\"61\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"500\" fill=\"currentColor\">1</text><polyline points=\"48.8,42.6 51.4,47.5 54.0,52.2 56.6,57.0 59.2,61.6 61.8,66.1 64.4,70.5 67.0,74.8 69.6,79.0 72.2,83.2 74.8,87.2 77.4,91.2 80.0,95.0 82.6,98.8 85.2,102.4 87.8,106.0 90.4,109.4 93.0,112.8 95.6,116.1 98.2,119.3 100.8,122.4 103.4,125.4 106.0,128.2 108.6,131.1 111.2,133.8 113.8,136.4 116.4,138.9 119.0,141.3 121.6,143.6 124.2,145.9 126.8,148.0 129.4,150.1 132.0,152.0 134.6,153.9 137.2,155.6 139.8,157.3 142.4,158.8 145.0,160.3 147.6,161.7 150.2,163.0 152.8,164.2 155.4,165.3 158.0,166.2 160.6,167.2 163.2,168.0 165.8,168.7 168.4,169.3 171.0,169.8 173.6,170.2 176.2,170.6 178.8,170.8 181.4,171.0 184.0,171.0 186.6,171.0 189.2,170.8 191.8,170.6 194.4,170.2 197.0,169.8 199.6,169.3 202.2,168.7 204.8,168.0 207.4,167.2 210.0,166.2 212.6,165.3 215.2,164.2 217.8,163.0 220.4,161.7 223.0,160.3 225.6,158.8 228.2,157.3 230.8,155.6 233.4,153.9 236.0,152.0 238.6,150.1 241.2,148.0 243.8,145.9 246.4,143.6 249.0,141.3 251.6,138.9 254.2,136.4 256.8,133.8 259.4,131.1 262.0,128.2 264.6,125.4 267.2,122.4 269.8,119.3 272.4,116.1 275.0,112.8 277.6,109.4 280.2,106.0 282.8,102.4 285.4,98.8 288.0,95.0 290.6,91.2 293.2,87.2 295.8,83.2 298.4,79.0 301.0,74.8 303.6,70.5 306.2,66.1 308.8,61.6 311.4,57.0 314.0,52.2 316.6,47.5 319.2,42.6 321.8,37.6 324.4,32.5 327.0,27.3 329.6,22.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><line x1=\"33.2\" y1=\"26.6\" x2=\"126.8\" y2=\"163.4\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"80\" cy=\"95.0\" r=\"4.5\" fill=\"#6366f1\"/><text x=\"90\" y=\"87.0\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">A</text><line x1=\"137.2\" y1=\"171.0\" x2=\"230.8\" y2=\"171.0\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"184\" cy=\"171.0\" r=\"4.5\" fill=\"#6366f1\"/><text x=\"194\" y=\"191.0\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">B</text><line x1=\"241.2\" y1=\"163.4\" x2=\"334.8\" y2=\"26.6\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"288\" cy=\"95.0\" r=\"4.5\" fill=\"#6366f1\"/><text x=\"286\" y=\"87.0\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"currentColor\">C</text></svg><p>1) Donner $f(a)$ et $f'(a)$ pour $a=0$, $a=2$, $a=4$. 2) Donner l'équation réduite de la tangente en $A$.</p>",
    "niveau": "Facile",
    "correction": "<p>$A$ : $f(0)=0$ ; la tangente descend de 2 pour 1 carreau → $f'(0)=-2$.<br>$B$ : $f(2)=-2$ ; tangente horizontale → $f'(2)=0$.<br>$C$ : $f(4)=0$ ; la tangente monte de 2 pour 1 → $f'(4)=2$.<br>2) $y=f'(0)(x-0)+f(0)=-2x$.</p>"
   },
   {
    "aide": "Fais toujours deux choses : lire la hauteur du point (pour $f(a)$), puis la pente de sa tangente (pour $f'(a)$).",
    "enonce": "<p><strong>Ex 2 et 3 (ta feuille) — méthode.</strong> Pour chaque point $A$, $B$, $C$, $D$ des courbes avec tangentes : donner $f(a)$ et $f'(a)$.</p>",
    "niveau": "Moyen",
    "correction": "<p><strong>Méthode.</strong> ① $f(a)$ : le point est sur la courbe, on lit son ordonnée. ② $f'(a)$ : sur la tangente, lis $\\Delta y$ pour un $\\Delta x$ de plusieurs carreaux vers la droite, puis divise. ③ Tangente horizontale → $f'(a)=0$ (sommet de la courbe). ④ Vérifie le signe : courbe qui monte → positif, qui descend → négatif.<br>Exemple de rédaction : « Au point $C$, la tangente est horizontale donc $f'(\\frac52)=0$, et $C$ a pour ordonnée 4 donc $f(\\frac52)=4$. » Refais chaque point de ta feuille avec cette méthode ; si tu m'envoies une photo plus nette des figures, je te donne les valeurs.</p>"
   },
   {
    "aide": "Place d'abord les 5 points, puis à chaque point dessine un petit segment de tangente avec la bonne pente.",
    "enonce": "<p><strong>Ex 4.</strong> À partir du tableau, donner une allure possible de la courbe de $g$ sur $[-4;4]$.</p><table><tr><th>$x$</th><th>−4</th><th>−2</th><th>0</th><th>2</th><th>3</th></tr><tr><td>$g(x)$</td><td>2</td><td>2</td><td>−1</td><td>0</td><td>2,5</td></tr><tr><td>$g'(x)$</td><td>0,5</td><td>−1</td><td>0</td><td>2</td><td>1</td></tr></table>",
    "niveau": "Moyen",
    "correction": "<p><strong>Méthode :</strong> ① place les points $(-4;2)$, $(-2;2)$, $(0;-1)$, $(2;0)$, $(3;2{,}5)$ ; ② à chacun, trace un petit trait de pente $0{,}5$ ; $-1$ ; $0$ ; $2$ ; $1$ ; ③ relie par une courbe lisse qui épouse ces tangentes.<br>Lecture : en $-4$ la courbe monte doucement, puis elle redescend (en $-2$ la pente est $-1$) ; elle descend jusqu'à un <strong>minimum en $x=0$</strong> (tangente horizontale, $g(0)=-1$) ; puis elle remonte de plus en plus vite ($g'(2)=2$) et continue de monter en $x=3$.</p><svg viewBox=\"0 0 400 190\" role=\"img\" aria-label=\"Allure possible de la courbe de g\" style=\"width:100%;max-width:440px;display:block;margin:12px auto\"><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"80\" y1=\"10\" x2=\"80\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"120\" y1=\"10\" x2=\"120\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"160\" y1=\"10\" x2=\"160\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"200\" y1=\"10\" x2=\"200\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"240\" y1=\"10\" x2=\"240\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"280\" y1=\"10\" x2=\"280\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"320\" y1=\"10\" x2=\"320\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"360\" y1=\"10\" x2=\"360\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"30\" y1=\"148\" x2=\"375\" y2=\"148\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"30\" y1=\"118\" x2=\"375\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"30\" y1=\"88\" x2=\"375\" y2=\"88\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"30\" y1=\"58\" x2=\"375\" y2=\"58\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"30\" y1=\"28\" x2=\"375\" y2=\"28\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"30\" y1=\"-2\" x2=\"375\" y2=\"-2\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"30\" y1=\"118\" x2=\"375\" y2=\"118\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"200\" y1=\"10\" x2=\"200\" y2=\"170\" stroke=\"currentColor\" stroke-opacity=\".6\"/><polyline points=\"40.0,58.0 44.0,56.5 48.0,55.0 52.0,53.6 56.0,52.2 60.0,51.0 64.0,49.8 68.0,48.8 72.0,47.9 76.0,47.2 80.0,46.8 84.0,46.5 88.0,46.5 92.0,46.7 96.0,47.3 100.0,48.2 104.0,49.4 108.0,50.9 112.0,52.9 116.0,55.2 120.0,58.0 120.0,58.0 124.0,61.4 128.0,65.4 132.0,70.0 136.0,75.0 140.0,80.5 144.0,86.3 148.0,92.2 152.0,98.3 156.0,104.4 160.0,110.5 164.0,116.4 168.0,122.1 172.0,127.4 176.0,132.3 180.0,136.8 184.0,140.6 188.0,143.7 192.0,146.0 196.0,147.5 200.0,148.0 200.0,148.0 204.0,148.1 208.0,148.2 212.0,148.5 216.0,148.7 220.0,148.9 224.0,149.1 228.0,149.1 232.0,149.0 236.0,148.6 240.0,148.0 244.0,147.1 248.0,145.8 252.0,144.2 256.0,142.1 260.0,139.6 264.0,136.5 268.0,132.8 272.0,128.6 276.0,123.6 280.0,118.0 280.0,118.0 282.0,114.8 284.0,111.3 286.0,107.5 288.0,103.5 290.0,99.2 292.0,94.9 294.0,90.4 296.0,85.8 298.0,81.3 300.0,76.8 302.0,72.3 304.0,68.0 306.0,63.8 308.0,59.8 310.0,56.1 312.0,52.7 314.0,49.7 316.0,47.0 318.0,44.8 320.0,43.0 360.0,13.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><line x1=\"16.0\" y1=\"67.0\" x2=\"64.0\" y2=\"49.0\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"40\" cy=\"58\" r=\"4\" fill=\"#6366f1\"/><line x1=\"96.0\" y1=\"40.0\" x2=\"144.0\" y2=\"76.0\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"120\" cy=\"58\" r=\"4\" fill=\"#6366f1\"/><line x1=\"176.0\" y1=\"148.0\" x2=\"224.0\" y2=\"148.0\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"200\" cy=\"148\" r=\"4\" fill=\"#6366f1\"/><line x1=\"256.0\" y1=\"154.0\" x2=\"304.0\" y2=\"82.0\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"280\" cy=\"118\" r=\"4\" fill=\"#6366f1\"/><line x1=\"296.0\" y1=\"61.0\" x2=\"344.0\" y2=\"25.0\" stroke=\"#ec4899\" stroke-width=\"1.8\"/><circle cx=\"320\" cy=\"43.0\" r=\"4\" fill=\"#6366f1\"/></svg><p><em>Une seule allure possible parmi d'autres : toute courbe lisse qui respecte les points et les pentes convient.</em></p>"
   },
   {
    "aide": "Fais tendre $h$ vers 0 dans l'expression donnée.",
    "enonce": "<p><strong>Ex 5 — partie 3.</strong> On donne $\\frac{f(0+h)-f(0)}{h}=h^2+h-2$. En déduire $f'(0)$ puis expliquer comment tracer la tangente correspondante.</p>",
    "niveau": "Moyen",
    "correction": "<p>Quand $h\\to0$ : $h^2+h-2\\to-2$ donc $f'(0)=-2$.<br><strong>Tracé :</strong> la tangente passe par le point de la courbe d'abscisse 0, de coordonnées $(0;f(0))$ (à lire sur le graphique), et son coefficient directeur est $-2$ : à partir de ce point, on descend de 2 carreaux quand on avance de 1 carreau vers la droite.<br>Équation : $y=-2x+f(0)$.<br><em>Parties 1 et 2 de l'exercice :</em> lis $f(a)$ et $f'(a)$ aux points d'abscisses $1$, $-1$, $-2$ avec la méthode de l'exercice 2 ; pour une équation de tangente lue graphiquement, lis la pente $m$ puis l'ordonnée à l'origine $p$ : $y=mx+p$.</p>"
   },
   {
    "aide": "1) $f'(1)$ = pente de $T_A$ = pente de $(AB)$. 4) Deux droites parallèles ont le même coefficient directeur.",
    "enonce": "<p><strong>Ex 6.</strong> $f$ est définie sur $]0;+\\infty[$. La droite $T_A$ est tangente à $\\mathcal{C}_f$ au point $A(1;20)$ et passe par $B(3;10)$.<br>1) Donner $f(1)$ et déterminer $f'(1)$. 2) Équation réduite de $T_A$. 3) $a>0$, $h\\neq0$ et $\\frac{f(a+h)-f(a)}{h}=4-\\frac{9}{a(a+h)}$ : déterminer $f'(a)$. 4) Existe-t-il une tangente à la courbe parallèle à la droite $d$ : $y=3x-2$ ?</p>",
    "niveau": "Difficile",
    "correction": "<p>1) $f(1)=20$ (ordonnée de $A$). $f'(1)$ = coefficient directeur de $T_A=(AB)$ : $\\frac{10-20}{3-1}=-5$.<br>2) $y=f'(1)(x-1)+f(1)=-5(x-1)+20=-5x+25$. <em>Contrôle :</em> en $x=3$, $-15+25=10$ ✓ ($B$ est sur la droite).<br>3) Quand $h\\to0$ : $\\frac{9}{a(a+h)}\\to\\frac{9}{a^2}$ donc $f'(a)=4-\\frac{9}{a^2}$. <em>Contrôle :</em> $f'(1)=4-9=-5$ ✓.<br>4) Une tangente est parallèle à $d$ si $f'(a)=3$ : $4-\\frac{9}{a^2}=3$ ⟺ $\\frac{9}{a^2}=1$ ⟺ $a^2=9$ ⟺ $a=3$ ou $a=-3$. Comme $a>0$ : $a=3$. <strong>Oui</strong>, la tangente au point d'abscisse 3 est parallèle à $d$.</p>"
   },
   {
    "aide": "4) $f'(2)$ est la pente de la tangente $(AB)$.",
    "enonce": "<p><strong>Ex 7 (questions 1 à 5).</strong> Une épidémie est modélisée par $f$ sur $[0;8]$ ($t$ en mois, $f(t)$ en milliers de malades). La droite $(AB)$ avec $A(2;96)$ et $B(4;208)$ est tangente à la courbe en $A$. On admet que $f'(t)$ est la vitesse de propagation.<br>1) Alerte quand il y a plus de 40 000 malades : quelle est sa durée ? 2) Variations de $f$ sur $[0;8]$. 3) Quand le nombre de malades est-il maximal ? Combien ? 4) Déterminer $f'(2)$ et interpréter. 5) Résoudre graphiquement $f'(t)=0$.</p>",
    "niveau": "Difficile",
    "correction": "<p>1) On lit sur le graphique où la courbe est au-dessus de 40 : environ de $t\\approx1$ à $t\\approx7{,}7$ (avec la formule $f(t)=-2t^3+12t^2+32t$ : $f(t)=40$ en $t\\approx0{,}96$ et $t\\approx7{,}73$). Durée de l'alerte ≈ <strong>6,8 mois</strong>.<br>2) $f$ est <strong>croissante sur $[0;5]$ puis décroissante sur $[5;8]$</strong> (maximum vers $t=5$).<br>3) Maximum au bout d'environ 5 mois (≈ 21 semaines) : environ <strong>210 milliers</strong>, soit 210 000 malades (exactement $t\\approx5{,}06$ et $f\\approx210{,}1$).<br>4) $f'(2)=\\frac{208-96}{4-2}=56$ : au bout de 2 mois, le nombre de malades augmente d'environ <strong>56 000 par mois</strong>.<br>5) $f'(t)=0$ quand la tangente est horizontale : $t\\approx5$ (le sommet de la courbe) — exactement $t=2+\\frac{2\\sqrt{21}}{3}\\approx5{,}06$.</p>"
   },
   {
    "aide": "7 b. i : fais tendre $h$ vers 0 dans l'expression donnée.",
    "enonce": "<p><strong>Ex 7 (questions 6 et 7).</strong> On admet que $f(t)=-2t^3+12t^2+32t$ sur $[0;8]$.<br>6) Taux de variation de $f$ : a. entre 2 et 4 mois ; b. entre 6 et 7 mois. Interpréter.<br>7) a. On donne $\\frac{f(2+h)-f(2)}{h}=56-2h^2$ : quel résultat retrouve-t-on ? b. Pour tout $a\\in]0;8[$ : $\\frac{f(a+h)-f(a)}{h}=-6a^2-6ah-2h^2+24a+12h+32$. i. En déduire $f'(a)$ puis $f'(7)$. ii. Tracer la tangente en $t=7$. iii. Comment retrouver les réponses de la question 6 ?</p>",
    "niveau": "Difficile",
    "correction": "<p>6) $f(2)=96$, $f(4)=192$, $f(6)=192$, $f(7)=126$.<br>a. $\\frac{192-96}{2}=48$ : entre 2 et 4 mois, <strong>+48 000 malades par mois en moyenne</strong>.<br>b. $\\frac{126-192}{1}=-66$ : entre 6 et 7 mois, <strong>−66 000 par mois</strong> (l'épidémie recule).<br>7) a. Quand $h\\to0$ : $56-2h^2\\to56$ : on retrouve $f'(2)=56$ (question 4).<br>b. i. $h\\to0$ : $f'(a)=-6a^2+24a+32$. Donc $f'(7)=-294+168+32=-94$.<br>ii. Tangente en 7 : $f(7)=126$, $y=-94(x-7)+126=-94x+784$ (pente très négative : $f$ décroît vite).<br>iii. On reprend l'expression avec $h$ non nul : pour 2 → 4, $a=2$ et $h=2$ : $-24-24-8+48+24+32=48$ ✓ ; pour 6 → 7, $a=6$ et $h=1$ : $-216-36-2+144+12+32=-66$ ✓.</p>"
   },
   {
    "aide": "Les 3 étapes du calcul : écrire, simplifier, $h\\to0$.",
    "enonce": "<p><strong>ÉVAL BLANCHE — Exercice A (5 pts)</strong> <em>(45 min pour tout l'éval blanche)</em> $f(x)=3x^2$. 1) Taux de variation entre 1 et 3. (1 pt) 2) Calculer $f'(2)$ avec $\\frac{f(2+h)-f(2)}{h}$ puis $h\\to0$. (2 pts) 3) Équation réduite de la tangente au point d'abscisse 2. (2 pts)</p>",
    "niveau": "Difficile",
    "correction": "<p>1) $\\frac{f(3)-f(1)}{3-1}=\\frac{27-3}{2}=12$. (1)<br>2) $\\frac{3(2+h)^2-12}{h}=\\frac{12+12h+3h^2-12}{h}=\\frac{12h+3h^2}{h}=12+3h\\to12$ donc $f'(2)=12$. (2)<br>3) $f(2)=12$ : $y=12(x-2)+12=12x-24+12=12x-12$. (2)</p>"
   },
   {
    "aide": "$f'(1)$ est la pente de la droite $(AB)$.",
    "enonce": "<p><strong>ÉVAL BLANCHE — Exercice B (5 pts)</strong> La tangente à $\\mathcal{C}_f$ au point $A(1;4)$ passe par $B(3;-2)$. 1) Donner $f(1)$ et $f'(1)$. (2 pts) 2) Équation réduite de cette tangente. (2 pts) 3) En $C(3;-1)$ de la courbe, la tangente est horizontale. Donner $f'(3)$ et l'équation de cette tangente. (1 pt)</p>",
    "niveau": "Difficile",
    "correction": "<p>1) $f(1)=4$ ; $f'(1)=\\frac{-2-4}{3-1}=-3$. (2)<br>2) $y=-3(x-1)+4=-3x+7$ (contrôle : $x=3$ donne $-2$ ✓). (2)<br>3) Tangente horizontale : $f'(3)=0$ ; équation $y=f'(3)(x-3)+f(3)=-1$. (1)</p>"
   },
   {
    "aide": "$d(2)=14$.",
    "enonce": "<p><strong>ÉVAL BLANCHE — Exercice C (6 pts)</strong> Un mobile glisse sur un rail : sa distance parcourue (m) est $d(t)=2t^2+3t$ ($t$ en s). 1) Vitesse moyenne entre $t=2$ et $t=5$. (1,5 pt) 2) Calculer $\\frac{d(2+h)-d(2)}{h}$ et simplifier. (2 pts) 3) En déduire la vitesse instantanée à $t=2$ et l'interpréter. (1,5 pt) 4) Équation de la tangente à la courbe de $d$ en $t=2$. (1 pt)</p>",
    "niveau": "Difficile",
    "correction": "<p>1) $d(2)=14$, $d(5)=65$ : $\\frac{65-14}{3}=17$ m/s. (1,5)<br>2) $\\frac{2(2+h)^2+3(2+h)-14}{h}=\\frac{8+8h+2h^2+6+3h-14}{h}=\\frac{11h+2h^2}{h}=11+2h$. (2)<br>3) $h\\to0$ : $d'(2)=11$ : à $t=2$ s, la vitesse instantanée est de <strong>11 m/s</strong>. (1,5)<br>4) $y=11(t-2)+14=11t-8$. (1)</p>"
   },
   {
    "aide": "Reviens aux définitions.",
    "enonce": "<p><strong>ÉVAL BLANCHE — Exercice D (4 pts)</strong> Vrai ou faux ? Justifier. (a) Si $f'(a)=0$, la tangente en $a$ est horizontale. (b) Si $f'(a)<0$, la fonction $f$ est croissante près de $a$. (c) Le nombre dérivé $f'(a)$ est égal au taux de variation de $f$ entre $a$ et $a+h$. (d) Deux tangentes parallèles ont le même nombre dérivé.</p>",
    "niveau": "Moyen",
    "correction": "<p>(a) <strong>Vrai</strong> : le coefficient directeur est 0. (1)<br>(b) <strong>Faux</strong> : pente négative, la courbe <em>descend</em> : $f$ décroît. (1)<br>(c) <strong>Faux</strong> : $f'(a)$ est la <em>limite</em> du taux quand $h\\to0$, pas le taux pour un $h$ donné. (1)<br>(d) <strong>Vrai</strong> : droites parallèles ⟺ même coefficient directeur. (1)<br><strong>Barème total : 20 points</strong> (A 5 + B 5 + C 6 + D 4).</p>"
   }
  ]
 }
});


/* Chap. 06 — Dérivation (2ᵉ partie) */
Object.assign(PREBUILT["Maths"], {
 "Chap. 06 — Dérivation (2ᵉ partie) : dérivées, variations & extrema": {
  "cours": "<div class=\"attention-box\"><strong>Ce que tu dois savoir faire (évaluation) :</strong> (1) dériver un polynôme ; (2) étudier le signe de $f'$ puis faire le tableau de variations ; (3) trouver les extrema ; (4) lire sur un graphique $f(a)$, $f'(a)$ et l'équation d'une droite tangente comme $D_1$. Le plus gros gain de points : les parties <strong>0</strong> et <strong>6</strong>.</div>\n\n<h3>0. La confusion n°1 : $f(2)$ ou $f'(2)$ ?</h3>\n<p><strong>Une comparaison avec une voiture.</strong> $f(2)$ = <em>où est la voiture</em> au bout de 2 secondes (sa position). $f'(2)$ = <em>à quelle vitesse elle roule</em> à cet instant. Ce sont deux informations différentes : on peut être très loin (grand $f(2)$) en roulant lentement (petit $f'(2)$).</p>\n<p>Le petit signe <strong>prime</strong> ( $'$ ) veut dire : « je parle de la <strong>pente</strong> », pas de la hauteur.</p>\n<table style=\"border-collapse:collapse;margin:10px auto;text-align:center\"><tr><th style=\"border:1px solid currentColor;padding:5px 11px\"></th><th style=\"border:1px solid currentColor;padding:5px 11px\">$f(2)$</th><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(2)$</th></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">Question posée</th><td style=\"border:1px solid currentColor;padding:5px 11px\">Où est la courbe ?</td><td style=\"border:1px solid currentColor;padding:5px 11px\">Comment la courbe monte-t-elle ?</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">Sur le graphique</th><td style=\"border:1px solid currentColor;padding:5px 11px\">l'<strong>ordonnée</strong> ($y$) du point d'abscisse 2</td><td style=\"border:1px solid currentColor;padding:5px 11px\">la <strong>pente de la tangente</strong> en ce point</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">Par le calcul</th><td style=\"border:1px solid currentColor;padding:5px 11px\">je remplace $x$ par 2 dans $f$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">je <strong>dérive d'abord</strong> ($f'$), puis je remplace $x$ par 2</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">Son signe</th><td style=\"border:1px solid currentColor;padding:5px 11px\">peut être $+$ ou $-$ selon que le point est au-dessus ou au-dessous de l'axe</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$+$ si la courbe monte, $-$ si elle descend, $0$ si elle est à plat</td></tr></table>\n<svg viewBox=\"0 0 294 404\" role=\"img\" aria-label=\"Courbe de f avec la tangente au point d'abscisse 2\" style=\"width:100%;max-width:294px;display:block;margin:12px auto\"><line x1=\"48.0\" y1=\"378.0\" x2=\"48.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"48.0\" y=\"325.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">-1</text><line x1=\"92.0\" y1=\"378.0\" x2=\"92.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"136.0\" y1=\"378.0\" x2=\"136.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"136.0\" y=\"325.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">1</text><line x1=\"180.0\" y1=\"378.0\" x2=\"180.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"180.0\" y=\"325.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">2</text><line x1=\"224.0\" y1=\"378.0\" x2=\"224.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"224.0\" y=\"325.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">3</text><line x1=\"268.0\" y1=\"378.0\" x2=\"268.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"268.0\" y=\"325.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">4</text><line x1=\"26.0\" y1=\"356.0\" x2=\"268.0\" y2=\"356.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"88.0\" y=\"359.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-1</text><line x1=\"26.0\" y1=\"312.0\" x2=\"268.0\" y2=\"312.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"26.0\" y1=\"268.0\" x2=\"268.0\" y2=\"268.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"88.0\" y=\"271.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">1</text><line x1=\"26.0\" y1=\"224.0\" x2=\"268.0\" y2=\"224.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"88.0\" y=\"227.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">2</text><line x1=\"26.0\" y1=\"180.0\" x2=\"268.0\" y2=\"180.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"88.0\" y=\"183.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">3</text><line x1=\"26.0\" y1=\"136.0\" x2=\"268.0\" y2=\"136.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"88.0\" y=\"139.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">4</text><line x1=\"26.0\" y1=\"92.0\" x2=\"268.0\" y2=\"92.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"88.0\" y=\"95.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">5</text><line x1=\"26.0\" y1=\"48.0\" x2=\"268.0\" y2=\"48.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"88.0\" y=\"51.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">6</text><line x1=\"26.0\" y1=\"312.0\" x2=\"268.0\" y2=\"312.0\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"92.0\" y1=\"378.0\" x2=\"92.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"180.0\" y1=\"312.0\" x2=\"180.0\" y2=\"180.0\" stroke=\"#888\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"92.0\" y1=\"180.0\" x2=\"180.0\" y2=\"180.0\" stroke=\"#888\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"114.0\" y1=\"312.0\" x2=\"235.0\" y2=\"70.0\" stroke=\"#ef4444\" stroke-width=\"2\"/><line x1=\"180.0\" y1=\"180.0\" x2=\"224.0\" y2=\"180.0\" stroke=\"#888\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"224.0\" y1=\"180.0\" x2=\"224.0\" y2=\"92.0\" stroke=\"#888\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><polyline points=\"26.0,218.5 27.7,221.1 29.4,223.5 31.2,226.0 32.9,228.3 34.6,230.6 36.3,232.8 38.1,234.9 39.8,237.0 41.5,239.0 43.2,241.0 45.0,242.9 46.7,244.7 48.4,246.4 50.1,248.1 51.9,249.7 53.6,251.2 55.3,252.7 57.0,254.1 58.7,255.4 60.5,256.7 62.2,257.9 63.9,259.0 65.6,260.1 67.4,261.1 69.1,262.0 70.8,262.9 72.5,263.7 74.3,264.4 76.0,265.1 77.7,265.7 79.4,266.2 81.1,266.7 82.9,267.1 84.6,267.4 86.3,267.6 88.0,267.8 89.8,267.9 91.5,268.0 93.2,268.0 94.9,267.9 96.7,267.8 98.4,267.5 100.1,267.3 101.8,266.9 103.5,266.5 105.3,266.0 107.0,265.4 108.7,264.8 110.4,264.1 112.2,263.4 113.9,262.6 115.6,261.7 117.3,260.7 119.1,259.7 120.8,258.6 122.5,257.4 124.2,256.2 126.0,254.9 127.7,253.5 129.4,252.1 131.1,250.6 132.8,249.0 134.6,247.4 136.3,245.7 138.0,243.9 139.7,242.1 141.5,240.2 143.2,238.2 144.9,236.2 146.6,234.1 148.4,231.9 150.1,229.7 151.8,227.4 153.5,225.0 155.2,222.5 157.0,220.0 158.7,217.4 160.4,214.8 162.1,212.1 163.9,209.3 165.6,206.5 167.3,203.5 169.0,200.6 170.8,197.5 172.5,194.4 174.2,191.2 175.9,188.0 177.7,184.6 179.4,181.2 181.1,177.8 182.8,174.3 184.5,170.7 186.3,167.0 188.0,163.3 189.7,159.5 191.4,155.6 193.2,151.7 194.9,147.7 196.6,143.6 198.3,139.5 200.1,135.3 201.8,131.0 203.5,126.7 205.2,122.3 206.9,117.8 208.7,113.3 210.4,108.7 212.1,104.0 213.8,99.3 215.6,94.5 217.3,89.6 219.0,84.7 220.7,79.7 222.5,74.6 224.2,69.4 225.9,64.2 227.6,59.0 229.4,53.6 231.1,48.2 232.8,42.7\" fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2.5\"/><circle cx=\"180.0\" cy=\"180.0\" r=\"4\" fill=\"#ef4444\"/><text x=\"186.0\" y=\"172.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A</text><text x=\"94.2\" y=\"160.2\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\">f(2) = 3</text><text x=\"226.2\" y=\"138.2\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\">+2</text><text x=\"202.0\" y=\"191.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\">+1</text><text x=\"228.4\" y=\"294.4\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\">tangente</text></svg>\n<p><strong>Sur ce dessin</strong> ($f(x)=\\frac{x^2}{2}+1$) : le point $A$ est à la hauteur 3 donc $f(2)=3$. La droite rouge (la tangente) monte de 2 quand on avance de 1 vers la droite, donc $f'(2)=2$. Les deux nombres sont différents, même s'ils sont petits tous les deux.</p>\n<div class=\"formula-box\"><strong>Exemple de calcul.</strong> $f(x)=x^2+3x$.<br>• $f(2)=2^2+3\\times2=10$ (on remplace dans $f$).<br>• $f'(x)=2x+3$, puis $f'(2)=2\\times2+3=7$ (on dérive, puis on remplace).<br>Phrase de conclusion : « au point d'abscisse 2, la courbe est à la hauteur 10 et monte avec une pente de 7 ».</div>\n\n<h3>1. Fonction dérivée et dérivées usuelles</h3>\n<p>$f'(a)$ est <strong>un nombre</strong> : la pente de la tangente au point d'abscisse $a$. Si cette pente existe pour tous les $a$ d'un intervalle $I$, $f$ est <strong>dérivable sur $I$</strong> et la <strong>fonction dérivée</strong> $f'$ est la fonction qui, à chaque $x$, associe la pente en ce point : $f' : x \\mapsto f'(x)$. On calcule la formule de $f'$ <em>une fois</em>, puis on l'utilise pour n'importe quel $x$.</p>\n<table style=\"border-collapse:collapse;margin:10px auto;text-align:center\"><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f(x)$ =</th><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(x)$ =</th><th style=\"border:1px solid currentColor;padding:5px 11px\">Pourquoi c'est logique</th></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$k$ (un nombre fixe)</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">la courbe est une droite horizontale : pente nulle</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$x$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$1$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">la droite $y=x$ monte de 1 quand on avance de 1</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$x^2$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$2x$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">plus $x$ est grand, plus la courbe est raide</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$x^3$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$3x^2$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">même idée : $3\\times x^{3-1}$</td></tr></table>\n<div class=\"retenir-box\"><strong>Astuce $x^n$.</strong> On met la puissance devant, puis on la baisse de 1 : $x^3 \\to 3x^2$, $x^2 \\to 2x^1 = 2x$, $x \\to 1x^0 = 1$. Toutes ces dérivées existent sur $\\mathbb{R}$.</div>\n<p><strong>Démonstration pour $x^2$ (à comprendre, pas à réciter).</strong> On calcule le taux de variation entre $a$ et $a+h$ :<br>$\\dfrac{(a+h)^2-a^2}{h}=\\dfrac{a^2+2ah+h^2-a^2}{h}=\\dfrac{2ah+h^2}{h}=2a+h$.<br>Quand $h$ devient très petit ($h\\to0$), $2a+h$ se rapproche de $2a$. Donc $f'(a)=2a$.</p>\n\n<h3>2. Dérivées et opérations</h3>\n<div class=\"formula-box\"><strong>Somme :</strong> $(u+v)'=u'+v'$ (on dérive <em>terme par terme</em>).<br><strong>Produit par un réel :</strong> $(ku)'=k\\,u'$ (le nombre devant <em>reste</em>, on dérive le reste).</div>\n<p><strong>Exemples de ta feuille, expliqués :</strong></p>\n<ul>\n<li>$f(x)=x^3+x^2$ → $f'(x)=3x^2+2x$.</li>\n<li>$g(x)=5x^2$ → le 5 reste, $x^2$ devient $2x$ : $g'(x)=5\\times2x=10x$.</li>\n<li>$h(x)=\\frac34x^2+5x$ → $h'(x)=\\frac34\\times2x+5\\times1=\\frac32x+5$ (c'est bien ton $\\frac64x+5$).</li>\n<li>$i(x)=4x^3-2x^2+3x+5$ → $4\\times3x^2-2\\times2x+3\\times1+0=12x^2-4x+3$. Le <strong>5 seul disparaît</strong> (dérivée d'un nombre fixe = 0).</li>\n</ul>\n\n<h3>3. Variations : le signe de $f'$ commande tout</h3>\n<p><strong>Idée simple.</strong> $f'$ = la pente. Pente positive : la courbe monte. Pente négative : elle descend. Pente nulle : elle est à plat. Donc <strong>pour savoir si $f$ monte ou descend, on regarde le signe de $f'$</strong> (et pas le signe de $f$).</p>\n<table style=\"border-collapse:collapse;margin:10px auto;text-align:center\"><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">Si sur $I$ …</th><th style=\"border:1px solid currentColor;padding:5px 11px\">alors $f$ est …</th></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(x)>0$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">strictement <strong>croissante</strong> ↗</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(x)<0$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">strictement <strong>décroissante</strong> ↘</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(x)=0$</th><td style=\"border:1px solid currentColor;padding:5px 11px\"><strong>constante</strong> →</td></tr></table>\n<p>Dans l'autre sens (3.1) : si $f$ est croissante, alors $f'(x)\\geqslant0$ ; si $f$ est décroissante, alors $f'(x)\\leqslant0$. (Avec « $\\geqslant$ » et pas « $>$ » : une courbe croissante peut avoir une pente nulle en un point isolé, comme $x^3$ en 0.)</p>\n\n<h3>4. Méthode : étudier les variations de $f$</h3>\n<div class=\"formula-box\"><strong>1)</strong> Je calcule $f'(x)$.<br><strong>2)</strong> J'étudie le signe de $f'(x)$ (je cherche quand elle s'annule, puis le signe de chaque côté).<br><strong>3)</strong> Je construis le tableau : ligne $x$, ligne $f'(x)$, ligne $f$ avec flèches ↗ ↘ et les valeurs de $f$ aux bornes et aux points où $f'$ s'annule.</div>\n<p><strong>Trouver le signe de $f'$ — deux cas à connaître.</strong></p>\n<ul>\n<li><strong>$f'(x)=ax+b$</strong> (droite) : elle s'annule en $x=-\\frac ba$. Après cette valeur, elle a le <em>signe de $a$</em> ; avant, le signe contraire.</li>\n<li><strong>$f'(x)$ du second degré avec deux racines</strong> $x_1<x_2$ : elle a le <em>signe de $a$ à l'extérieur</em> des racines et le signe contraire <em>entre</em> les racines. Si elle est factorisée, $\\frac34(x-2)(x-4)$ par exemple, les racines se lisent directement : 2 et 4.</li>\n</ul>\n<p><strong>Exemple 2 (ta feuille).</strong> $f(x)=-5x^2+3x-5$ sur $[-5\\,;\\,5]$.<br>① $f'(x)=-10x+3$.<br>② $f'(x)=0 \\iff x=0{,}3$. Ici $a=-10<0$ : après 0,3, $f'$ est négative ; avant, positive.<br>③ Tableau (tu avais bon) ; on calcule $f(-5)=-125-15-5=-145$, $f(0{,}3)=-0{,}45+0{,}9-5=-4{,}55$, $f(5)=-125+15-5=-115$ :</p>\n<table style=\"border-collapse:collapse;margin:10px auto;text-align:center\"><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$x$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$-5$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0{,}3$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$5$</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(x)$</th><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$+$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$-$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$-145$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">↗</td><td style=\"border:1px solid currentColor;padding:5px 11px\"><strong>$-4{,}55$</strong></td><td style=\"border:1px solid currentColor;padding:5px 11px\">↘</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$-115$</td></tr></table>\n<h3>5. Extrema d'une fonction</h3>\n<div class=\"formula-box\"><strong>Maximum :</strong> $f$ admet un maximum $M$ en $c$ si pour tout $x$ de $I$, $f(x)\\leqslant f(c)$ (aucun point plus haut). <strong>Minimum :</strong> $f(x)\\geqslant f(c)$ (aucun point plus bas). Un <strong>extremum</strong> = un maximum ou un minimum. Graphiquement : l'ordonnée du point « le plus haut » ou « le plus bas ».</div>\n<p><strong>Exemple 3.</strong> Pour $f(x)=-5x^2+3x-5$ sur $[-5\\,;\\,5]$ : oui, $f$ admet un <strong>maximum</strong> égal à $-4{,}55$, atteint en $x=0{,}3$ (c'est le sommet du tableau). Le minimum est $-145$, atteint au bord $x=-5$. Remarque à compléter : ici $f'(\\mathbf{0{,}3})=0$.</p>\n<div class=\"retenir-box\"><strong>À retenir (trois phrases).</strong><br>• Si $f$ atteint un extremum en un point $c$ qui n'est <em>pas une borne</em> de l'intervalle, alors $f'(c)=0$ (tangente horizontale).<br>• <strong>Mais la réciproque est fausse</strong> : $f'(c)=0$ ne suffit pas. Exemple : $f(x)=x^3$, $f'(x)=3x^2$, $f'(0)=0$ et pourtant $f(0)=0$ n'est pas un extremum.<br>• On a un <strong>extremum local</strong> quand <strong>$f'$ s'annule <em>en changeant de signe</em></strong> (un sommet ou un creux de la courbe).</div>\n<p><strong>Exemple 4 (lecture graphique).</strong> Sur la courbe de l'exemple 4 : maximum local égal à <strong>2</strong> atteint en $x=2$ ; minimum local égal à <strong>1</strong> atteint en $x=4$. On lit des <em>valeurs de $f$</em> (des $y$), pas des $x$ : « le maximum vaut 2, atteint en $x=2$ ».</p>\n<p><strong>Exemple 5.</strong> $f(x)=\\frac{x^3}{4}-\\frac94x^2+6x-3$ sur $[0\\,;\\,6]$.<br>① $f'(x)=\\frac34x^2-\\frac92x+6=\\frac34(x-2)(x-4)$. Racines 2 et 4.<br>② $a=\\frac34>0$ : $f'$ est positive à l'extérieur des racines, négative entre 2 et 4.<br>③ Valeurs : $f(0)=-3$ ; $f(2)=2-9+12-3=2$ ; $f(4)=16-36+24-3=1$ ; $f(6)=54-81+36-3=6$.</p>\n<table style=\"border-collapse:collapse;margin:10px auto;text-align:center\"><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$x$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$2$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$4$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$6$</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(x)$</th><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$+$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$-$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$+$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$-3$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">↗</td><td style=\"border:1px solid currentColor;padding:5px 11px\"><strong>$2$</strong></td><td style=\"border:1px solid currentColor;padding:5px 11px\">↘</td><td style=\"border:1px solid currentColor;padding:5px 11px\"><strong>$1$</strong></td><td style=\"border:1px solid currentColor;padding:5px 11px\">↗</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$6$</td></tr></table>\n<p>On retrouve bien : maximum <em>local</em> 2 en $x=2$, minimum <em>local</em> 1 en $x=4$. Attention : sur tout l'intervalle $[0\\,;\\,6]$, le plus grand $y$ est $f(6)=6$ et le plus petit est $f(0)=-3$ (aux bornes). « Local » = le plus haut <em>autour</em> de ce point.</p>\n\n<h3>6. Lire un graphique : $f(a)$, $f'(a)$, et « que vaut $D_1$ ? »</h3>\n<p>$D_1$ (ou $T$, ou $\\Delta$) est le <em>nom d'une droite</em> dessinée sur le graphique, très souvent <strong>la tangente</strong> en un point $A$. Une droite se décrit par son <strong>équation</strong> $y=mx+p$ où $m$ est la <strong>pente</strong> (coefficient directeur) et $p$ l'<strong>ordonnée à l'origine</strong> (là où elle coupe l'axe des $y$). Donc « $D_1$ » n'est ni un nombre ni juste la pente : la réponse dépend de la question.</p>\n<table style=\"border-collapse:collapse;margin:10px auto;text-align:center\"><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">Question</th><th style=\"border:1px solid currentColor;padding:5px 11px\">Ce que tu réponds</th></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">Lire $f(a)$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">la hauteur ($y$) du point $A$ sur la courbe</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">Lire $f'(a)$ ou « la pente de $D_1$ »</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$m$ seul : $m=\\dfrac{\\Delta y}{\\Delta x}$ ($\\Delta y$ = montée, $\\Delta x$ = avancée)</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">« Déterminer l'équation de $D_1$ »</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$y=mx+p$ : $m$ (pente) <em>et</em> $p$ (ordonnée où la droite coupe l'axe des $y$)</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">Tangente horizontale</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$f'(a)=0$ et l'équation est $y=f(a)$</td></tr></table><svg viewBox=\"0 0 232 442\" role=\"img\" aria-label=\"Courbe Cf et droite D1 tangente en A\" style=\"width:100%;max-width:232px;display:block;margin:12px auto\"><line x1=\"26.0\" y1=\"416.0\" x2=\"26.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"26.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">-1</text><line x1=\"56.0\" y1=\"416.0\" x2=\"56.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"86.0\" y1=\"416.0\" x2=\"86.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"86.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">1</text><line x1=\"116.0\" y1=\"416.0\" x2=\"116.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"116.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">2</text><line x1=\"146.0\" y1=\"416.0\" x2=\"146.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"146.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">3</text><line x1=\"176.0\" y1=\"416.0\" x2=\"176.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"176.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">4</text><line x1=\"206.0\" y1=\"416.0\" x2=\"206.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"206.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">5</text><line x1=\"26.0\" y1=\"416.0\" x2=\"206.0\" y2=\"416.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"419.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-5</text><line x1=\"26.0\" y1=\"386.0\" x2=\"206.0\" y2=\"386.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"389.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-4</text><line x1=\"26.0\" y1=\"356.0\" x2=\"206.0\" y2=\"356.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"359.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-3</text><line x1=\"26.0\" y1=\"326.0\" x2=\"206.0\" y2=\"326.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"329.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-2</text><line x1=\"26.0\" y1=\"296.0\" x2=\"206.0\" y2=\"296.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"299.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-1</text><line x1=\"26.0\" y1=\"266.0\" x2=\"206.0\" y2=\"266.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"26.0\" y1=\"236.0\" x2=\"206.0\" y2=\"236.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"239.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">1</text><line x1=\"26.0\" y1=\"206.0\" x2=\"206.0\" y2=\"206.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"209.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">2</text><line x1=\"26.0\" y1=\"176.0\" x2=\"206.0\" y2=\"176.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"179.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">3</text><line x1=\"26.0\" y1=\"146.0\" x2=\"206.0\" y2=\"146.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"149.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">4</text><line x1=\"26.0\" y1=\"116.0\" x2=\"206.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"119.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">5</text><line x1=\"26.0\" y1=\"86.0\" x2=\"206.0\" y2=\"86.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"89.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">6</text><line x1=\"26.0\" y1=\"56.0\" x2=\"206.0\" y2=\"56.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"59.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">7</text><line x1=\"26.0\" y1=\"26.0\" x2=\"206.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"29.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">8</text><line x1=\"26.0\" y1=\"266.0\" x2=\"206.0\" y2=\"266.0\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"56.0\" y1=\"416.0\" x2=\"56.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"56.0\" y1=\"386.0\" x2=\"182.0\" y2=\"134.0\" stroke=\"#ef4444\" stroke-width=\"2\"/><polyline points=\"62.0,138.8 63.1,142.5 64.1,146.2 65.2,149.8 66.2,153.3 67.2,156.8 68.3,160.2 69.3,163.5 70.4,166.7 71.5,169.8 72.5,172.9 73.5,175.9 74.6,178.9 75.7,181.7 76.7,184.5 77.8,187.2 78.8,189.9 79.8,192.4 80.9,194.9 82.0,197.4 83.0,199.7 84.1,202.0 85.1,204.2 86.2,206.3 87.2,208.4 88.2,210.3 89.3,212.2 90.3,214.1 91.4,215.8 92.4,217.5 93.5,219.1 94.6,220.7 95.6,222.1 96.7,223.5 97.7,224.8 98.8,226.1 99.8,227.3 100.9,228.3 101.9,229.4 103.0,230.3 104.0,231.2 105.0,232.0 106.1,232.7 107.2,233.4 108.2,234.0 109.2,234.5 110.3,234.9 111.3,235.3 112.4,235.6 113.5,235.8 114.5,235.9 115.6,236.0 116.6,236.0 117.7,235.9 118.7,235.8 119.8,235.5 120.8,235.2 121.9,234.9 122.9,234.4 124.0,233.9 125.0,233.3 126.0,232.6 127.1,231.9 128.2,231.1 129.2,230.2 130.2,229.2 131.3,228.2 132.4,227.1 133.4,225.9 134.4,224.7 135.5,223.3 136.6,221.9 137.6,220.4 138.7,218.9 139.7,217.3 140.8,215.6 141.8,213.8 142.9,212.0 143.9,210.1 144.9,208.1 146.0,206.0 147.1,203.9 148.1,201.7 149.2,199.4 150.2,197.0 151.3,194.6 152.3,192.1 153.4,189.5 154.4,186.8 155.5,184.1 156.5,181.3 157.5,178.5 158.6,175.5 159.7,172.5 160.7,169.4 161.8,166.2 162.8,163.0 163.9,159.7 164.9,156.3 166.0,152.8 167.0,149.3 168.1,145.7 169.1,142.0 170.1,138.3 171.2,134.4 172.2,130.5 173.3,126.6 174.4,122.5 175.4,118.4 176.4,114.2 177.5,109.9 178.6,105.6 179.6,101.2 180.7,96.7 181.7,92.1 182.8,87.5 183.8,82.8 184.9,78.0 185.9,73.1 187.0,68.2 188.0,63.2\" fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2.5\"/><circle cx=\"146.0\" cy=\"206.0\" r=\"4\" fill=\"#ef4444\"/><text x=\"152.0\" y=\"198.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A</text><circle cx=\"116.0\" cy=\"266.0\" r=\"4\" fill=\"#ef4444\"/><circle cx=\"176.0\" cy=\"146.0\" r=\"4\" fill=\"#ef4444\"/><circle cx=\"56.0\" cy=\"386.0\" r=\"4\" fill=\"#ef4444\"/><text x=\"179.0\" y=\"170.0\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\">D1</text><text x=\"131.0\" y=\"62.0\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\">Cf</text></svg>\n<p><strong>Sur ce dessin.</strong> $D_1$ est tangente à $C_f$ en $A(3\\,;\\,2)$. $f(3)=2$ (hauteur de $A$). Pour la pente : $D_1$ passe par $(2\\,;\\,0)$ et $(4\\,;\\,4)$ : on avance de 2 et on monte de 4, donc $m=\\frac42=2$, soit $f'(3)=2$. Elle coupe l'axe des $y$ en $-4$, donc $p=-4$ et <strong>$D_1 : y=2x-4$</strong>.</p>\n<div class=\"formula-box\"><strong>Si $p$ n'est pas lisible :</strong> $y=f'(a)\\,(x-a)+f(a)$. Ici : $y=2(x-3)+2=2x-4$ ✓.</div>\n<p><strong>Comment lire la pente sans se tromper.</strong> ① Choisis deux points de la droite qui tombent <em>exactement sur des croisements de carreaux</em>. ② Compte l'avancée vers la droite ($\\Delta x$) puis la montée ($\\Delta y$). ③ Si la droite <em>descend</em>, $\\Delta y$ est négatif et la pente aussi. ④ Divise : $m=\\Delta y/\\Delta x$.</p>\n\n<h3>7. Les erreurs qui coûtent des points</h3>\n<ul>\n<li>Répondre $f(2)$ quand on demande $f'(2)$ : <strong>lire la hauteur</strong> au lieu de la <strong>pente</strong>.</li>\n<li>Calculer $f'(2)$ en remplaçant $x=2$ <em>dans $f$</em> : il faut d'abord <strong>dériver</strong>.</li>\n<li>Oublier que le $5$ seul dans $4x^3-2x^2+3x+5$ disparaît à la dérivation.</li>\n<li>Écrire « $f$ est positive » au lieu de « $f'$ est positive » (ce n'est pas la même chose).</li>\n<li>Dire « $f'(c)=0$ donc extremum » sans vérifier que le signe <strong>change</strong>.</li>\n<li>Pour les extrema, donner le $x$ au lieu de la valeur ($y$) — ou l'inverse : écris les deux (« maximum 2 en $x=2$ »).</li>\n</ul>\n\n<h3>8. À retenir</h3>\n<div class=\"retenir-box\">• $f(a)$ = <strong>hauteur</strong> ; $f'(a)$ = <strong>pente de la tangente</strong>.<br>• $k'=0$ ; $x'=1$ ; $(x^2)'=2x$ ; $(x^3)'=3x^2$ ; $(u+v)'=u'+v'$ ; $(ku)'=ku'$.<br>• $f'>0 \\Rightarrow f$ ↗ ; $f'<0 \\Rightarrow f$ ↘ ; $f'=0 \\Rightarrow f$ constante.<br>• Méthode : $f'$ → signe de $f'$ → tableau → extrema.<br>• Extremum local : $f'$ s'annule <strong>en changeant de signe</strong>. La réciproque de « extremum ⇒ $f'=0$ » est fausse.<br>• Droite : $y=mx+p$ ; tangente : $y=f'(a)(x-a)+f(a)$.</div>\n",
  "flashcards": [
   {
    "q": "$f(2)$ sur un graphique : que lit-on ?",
    "a": "La hauteur ($y$) du point de la courbe d'abscisse 2.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "$f'(2)$ sur un graphique : que lit-on ?",
    "a": "La pente de la tangente à la courbe au point d'abscisse 2.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Différence entre $f(2)$ et $f'(2)$ (comparaison avec une voiture) ?",
    "a": "$f(2)$ = où est la voiture (position) ; $f'(2)$ = à quelle vitesse elle roule (pente).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Comment calculer $f(2)$ ? Et $f'(2)$ ?",
    "a": "$f(2)$ : je remplace $x$ par 2 dans $f$. $f'(2)$ : je dérive d'abord pour avoir $f'(x)$, puis je remplace $x$ par 2.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Que veut dire le signe « prime » ( $'$ ) ?",
    "a": "On parle de la pente (de la dérivée), pas de la hauteur.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si $f'(a)>0$, que fait la courbe en $a$ ?",
    "a": "Elle monte (tangente qui monte).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si $f'(a)<0$, que fait la courbe en $a$ ?",
    "a": "Elle descend.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si $f'(a)=0$, que fait la courbe en $a$ ?",
    "a": "Tangente horizontale (souvent un sommet ou un creux).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée d'un nombre fixe $k$",
    "a": "$0$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de $x$",
    "a": "$1$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de $x^2$",
    "a": "$2x$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de $x^3$",
    "a": "$3x^2$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Astuce pour dériver $x^n$",
    "a": "On met la puissance devant et on la baisse de 1 : $nx^{n-1}$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "$(u+v)'=$ ?",
    "a": "$u'+v'$ : on dérive terme par terme.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "$(ku)'=$ ?",
    "a": "$k\\,u'$ : le nombre devant reste.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de $5x^2$",
    "a": "$5\\times2x=10x$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de $4x^3-2x^2+3x+5$",
    "a": "$12x^2-4x+3$ (le $5$ seul disparaît).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Dérivée de $\\frac34x^2+5x$",
    "a": "$\\frac32x+5$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si $f'(x)>0$ sur $I$ …",
    "a": "… alors $f$ est strictement croissante sur $I$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si $f'(x)<0$ sur $I$ …",
    "a": "… alors $f$ est strictement décroissante sur $I$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si $f'(x)=0$ sur $I$ …",
    "a": "… alors $f$ est constante sur $I$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si $f$ est croissante sur $I$, que dit-on de $f'$ ?",
    "a": "$f'(x)\\geqslant0$ sur $I$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Les 3 étapes pour étudier les variations",
    "a": "① calculer $f'(x)$ ② étudier son signe ③ en déduire les variations dans un tableau.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Signe de $ax+b$",
    "a": "Racine $-\\frac ba$ ; signe de $a$ après la racine, signe contraire avant.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Signe d'un trinôme à deux racines",
    "a": "Signe de $a$ à l'extérieur des racines, signe contraire entre les racines.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Maximum de $f$ en $c$",
    "a": "$f(x)\\leqslant f(c)$ pour tout $x$ de $I$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Minimum de $f$ en $c$",
    "a": "$f(x)\\geqslant f(c)$ pour tout $x$ de $I$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Si $f$ a un extremum en $c$ (pas une borne), que vaut $f'(c)$ ?",
    "a": "$f'(c)=0$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "$f'(c)=0$ prouve-t-il un extremum en $c$ ?",
    "a": "Non. Exemple : $x^3$ en 0 ($f'(0)=0$ mais pas d'extremum).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Quand a-t-on un extremum local ?",
    "a": "Quand $f'$ s'annule en changeant de signe.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Extremum sur un graphique : que lit-on ?",
    "a": "L'ordonnée ($y$) du point le plus haut ou le plus bas. J'écris aussi le $x$ : « maximum 2 en $x=2$ ».",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Que représente $D_1$ sur un graphique ?",
    "a": "Le nom d'une droite (souvent la tangente en un point $A$).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Équation réduite d'une droite",
    "a": "$y=mx+p$ ($m$ pente, $p$ ordonnée à l'origine).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Comment lire la pente $m$ d'une droite",
    "a": "$m=\\dfrac{\\Delta y}{\\Delta x}$ : montée / avancée entre deux points sur des croisements de carreaux.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "On demande « l'équation de $D_1$ » : que répondre ?",
    "a": "$y=mx+p$, avec la pente $m$ et l'ordonnée à l'origine $p$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "On demande « $f'(a)$ » avec $D_1$ tangente en $A$ : que répondre ?",
    "a": "La pente $m$ de $D_1$ seulement.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Équation de la tangente en $a$",
    "a": "$y=f'(a)(x-a)+f(a)$.",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   },
   {
    "q": "Tangente horizontale en $a$ : son équation ?",
    "a": "$y=f(a)$ (et $f'(a)=0$).",
    "score": 0,
    "interval": 0,
    "ease": 2.5,
    "due": null
   }
  ],
  "exercices": [
   {
    "aide": "On dérive terme par terme : le nombre devant reste, la puissance passe devant et baisse de 1, un nombre seul disparaît.",
    "enonce": "<p>Dérive chaque fonction (définie sur $\\mathbb{R}$).<br>a) $f(x)=2x^3-5x^2+x-7$ b) $g(x)=-4x^2+9$ c) $h(x)=\\frac{x^3}{3}-\\frac{x^2}{2}+x$ d) $k(x)=7$ e) $m(x)=5x-3x^3$</p>",
    "niveau": "Facile",
    "correction": "<p>a) $f'(x)=6x^2-10x+1$ (le $-7$ disparaît).<br>b) $g'(x)=-8x$ (le $9$ disparaît).<br>c) $h'(x)=\\frac{3x^2}{3}-\\frac{2x}{2}+1=x^2-x+1$.<br>d) $k'(x)=0$ (nombre fixe).<br>e) $m'(x)=5-9x^2$.</p>"
   },
   {
    "aide": "Pour $f'(2)$ : d'abord $f'(x)$, ensuite $x=2$.",
    "enonce": "<p>Soit $f(x)=x^2+3x$.<br>1) Calcule $f(2)$ puis $f'(2)$.<br>2) Calcule $f(-1)$ puis $f'(-1)$.<br>3) Écris une phrase qui explique ce que représente chaque nombre pour le point d'abscisse 2.</p>",
    "niveau": "Facile",
    "correction": "<p>1) $f(2)=4+6=10$. $f'(x)=2x+3$ donc $f'(2)=7$.<br>2) $f(-1)=1-3=-2$. $f'(-1)=2\\times(-1)+3=1$.<br>3) « Au point d'abscisse 2, la courbe est à la hauteur 10 ($f(2)=10$) et sa tangente monte avec une pente de 7 ($f'(2)=7$). »<br><strong>Piège :</strong> $f(2)$ se calcule dans $f$ ; $f'(2)$ se calcule dans $f'$.</p>"
   },
   {
    "aide": "$f(a)$ : la hauteur. $f'(a)$ : monte (+), descend (−), plat (0).",
    "enonce": "<p>Voici la courbe de $f$ sur $[0\\,;\\,6]$ (celle de l'exemple 4). $A$ a pour abscisse 2 et $B$ pour abscisse 4.</p><svg viewBox=\"0 0 290 392\" role=\"img\" aria-label=\"Courbe de f sur [0 ; 6] avec les points A et B\" style=\"width:100%;max-width:290px;display:block;margin:12px auto\"><line x1=\"43.0\" y1=\"366.0\" x2=\"43.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"77.0\" y1=\"366.0\" x2=\"77.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"77.0\" y=\"260.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">1</text><line x1=\"111.0\" y1=\"366.0\" x2=\"111.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"111.0\" y=\"260.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">2</text><line x1=\"145.0\" y1=\"366.0\" x2=\"145.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"145.0\" y=\"260.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">3</text><line x1=\"179.0\" y1=\"366.0\" x2=\"179.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"179.0\" y=\"260.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">4</text><line x1=\"213.0\" y1=\"366.0\" x2=\"213.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"213.0\" y=\"260.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">5</text><line x1=\"247.0\" y1=\"366.0\" x2=\"247.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"247.0\" y=\"260.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">6</text><line x1=\"26.0\" y1=\"349.0\" x2=\"264.0\" y2=\"349.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39.0\" y=\"352.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-3</text><line x1=\"26.0\" y1=\"315.0\" x2=\"264.0\" y2=\"315.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39.0\" y=\"318.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-2</text><line x1=\"26.0\" y1=\"281.0\" x2=\"264.0\" y2=\"281.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39.0\" y=\"284.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-1</text><line x1=\"26.0\" y1=\"247.0\" x2=\"264.0\" y2=\"247.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"26.0\" y1=\"213.0\" x2=\"264.0\" y2=\"213.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39.0\" y=\"216.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">1</text><line x1=\"26.0\" y1=\"179.0\" x2=\"264.0\" y2=\"179.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39.0\" y=\"182.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">2</text><line x1=\"26.0\" y1=\"145.0\" x2=\"264.0\" y2=\"145.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39.0\" y=\"148.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">3</text><line x1=\"26.0\" y1=\"111.0\" x2=\"264.0\" y2=\"111.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39.0\" y=\"114.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">4</text><line x1=\"26.0\" y1=\"77.0\" x2=\"264.0\" y2=\"77.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39.0\" y=\"80.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">5</text><line x1=\"26.0\" y1=\"43.0\" x2=\"264.0\" y2=\"43.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"39.0\" y=\"46.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">6</text><line x1=\"26.0\" y1=\"247.0\" x2=\"264.0\" y2=\"247.0\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"43.0\" y1=\"366.0\" x2=\"43.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".6\"/><polyline points=\"43.0,349.0 44.7,339.0 46.4,329.4 48.1,320.1 49.8,311.2 51.5,302.6 53.2,294.5 54.9,286.6 56.6,279.1 58.3,271.9 60.0,265.1 61.7,258.5 63.4,252.3 65.1,246.4 66.8,240.8 68.5,235.4 70.2,230.4 71.9,225.7 73.6,221.2 75.3,217.0 77.0,213.0 78.7,209.3 80.4,205.9 82.1,202.6 83.8,199.7 85.5,196.9 87.2,194.4 88.9,192.1 90.6,190.0 92.3,188.1 94.0,186.4 95.7,184.9 97.4,183.6 99.1,182.5 100.8,181.5 102.5,180.7 104.2,180.1 105.9,179.6 107.6,179.3 109.3,179.1 111.0,179.0 112.7,179.1 114.4,179.2 116.1,179.5 117.8,180.0 119.5,180.5 121.2,181.1 122.9,181.8 124.6,182.5 126.3,183.4 128.0,184.3 129.7,185.3 131.4,186.3 133.1,187.4 134.8,188.6 136.5,189.8 138.2,191.0 139.9,192.2 141.6,193.5 143.3,194.7 145.0,196.0 146.7,197.3 148.4,198.5 150.1,199.8 151.8,201.0 153.5,202.2 155.2,203.4 156.9,204.6 158.6,205.7 160.3,206.7 162.0,207.7 163.7,208.6 165.4,209.5 167.1,210.2 168.8,210.9 170.5,211.5 172.2,212.0 173.9,212.5 175.6,212.8 177.3,212.9 179.0,213.0 180.7,212.9 182.4,212.7 184.1,212.4 185.8,211.9 187.5,211.3 189.2,210.5 190.9,209.5 192.6,208.4 194.3,207.1 196.0,205.6 197.7,203.9 199.4,202.0 201.1,199.9 202.8,197.6 204.5,195.1 206.2,192.3 207.9,189.4 209.6,186.1 211.3,182.7 213.0,179.0 214.7,175.0 216.4,170.8 218.1,166.3 219.8,161.6 221.5,156.6 223.2,151.2 224.9,145.6 226.6,139.7 228.3,133.5 230.0,126.9 231.7,120.1 233.4,112.9 235.1,105.4 236.8,97.5 238.5,89.4 240.2,80.8 241.9,71.9 243.6,62.6 245.3,53.0 247.0,43.0\" fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2.5\"/><circle cx=\"111.0\" cy=\"179.0\" r=\"4\" fill=\"#ef4444\"/><text x=\"117.0\" y=\"171.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A</text><circle cx=\"179.0\" cy=\"213.0\" r=\"4\" fill=\"#ef4444\"/><text x=\"185.0\" y=\"229.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">B</text></svg><p>1) Lis $f(2)$ et $f(4)$.<br>2) Que valent $f'(2)$ et $f'(4)$ ? Justifie.<br>3) Sans calculer, donne le signe de $f'(1)$, $f'(3)$ et $f'(5)$.</p>",
    "niveau": "Moyen",
    "correction": "<p>1) $f(2)=2$ ($A$ est à la hauteur 2) et $f(4)=1$ ($B$ est à la hauteur 1).<br>2) En $A$ et en $B$ la tangente est horizontale (sommet et creux), donc $f'(2)=0$ et $f'(4)=0$.<br>3) En 1 la courbe monte : $f'(1)>0$. En 3 elle descend : $f'(3)<0$. En 5 elle monte : $f'(5)>0$.<br>(Vérification avec $f'(x)=\\frac34(x-2)(x-4)$ : $f'(1)=\\frac94$, $f'(3)=-\\frac34$, $f'(5)=\\frac94$.)</p>"
   },
   {
    "aide": "Pente = montée ÷ avancée. $p$ = valeur de $y$ quand $x=0$.",
    "enonce": "<p>La droite $D_1$ est tangente à la courbe $C_f$ au point $A$ d'abscisse 3.</p><svg viewBox=\"0 0 232 442\" role=\"img\" aria-label=\"Courbe Cf et droite D1 tangente en A\" style=\"width:100%;max-width:232px;display:block;margin:12px auto\"><line x1=\"26.0\" y1=\"416.0\" x2=\"26.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"26.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">-1</text><line x1=\"56.0\" y1=\"416.0\" x2=\"56.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"86.0\" y1=\"416.0\" x2=\"86.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"86.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">1</text><line x1=\"116.0\" y1=\"416.0\" x2=\"116.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"116.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">2</text><line x1=\"146.0\" y1=\"416.0\" x2=\"146.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"146.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">3</text><line x1=\"176.0\" y1=\"416.0\" x2=\"176.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"176.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">4</text><line x1=\"206.0\" y1=\"416.0\" x2=\"206.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"206.0\" y=\"279.0\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\" fill-opacity=\".7\">5</text><line x1=\"26.0\" y1=\"416.0\" x2=\"206.0\" y2=\"416.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"419.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-5</text><line x1=\"26.0\" y1=\"386.0\" x2=\"206.0\" y2=\"386.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"389.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-4</text><line x1=\"26.0\" y1=\"356.0\" x2=\"206.0\" y2=\"356.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"359.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-3</text><line x1=\"26.0\" y1=\"326.0\" x2=\"206.0\" y2=\"326.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"329.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-2</text><line x1=\"26.0\" y1=\"296.0\" x2=\"206.0\" y2=\"296.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"299.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">-1</text><line x1=\"26.0\" y1=\"266.0\" x2=\"206.0\" y2=\"266.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><line x1=\"26.0\" y1=\"236.0\" x2=\"206.0\" y2=\"236.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"239.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">1</text><line x1=\"26.0\" y1=\"206.0\" x2=\"206.0\" y2=\"206.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"209.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">2</text><line x1=\"26.0\" y1=\"176.0\" x2=\"206.0\" y2=\"176.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"179.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">3</text><line x1=\"26.0\" y1=\"146.0\" x2=\"206.0\" y2=\"146.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"149.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">4</text><line x1=\"26.0\" y1=\"116.0\" x2=\"206.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"119.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">5</text><line x1=\"26.0\" y1=\"86.0\" x2=\"206.0\" y2=\"86.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"89.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">6</text><line x1=\"26.0\" y1=\"56.0\" x2=\"206.0\" y2=\"56.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"59.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">7</text><line x1=\"26.0\" y1=\"26.0\" x2=\"206.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".12\"/><text x=\"52.0\" y=\"29.5\" font-size=\"10\" text-anchor=\"end\" fill=\"currentColor\" fill-opacity=\".7\">8</text><line x1=\"26.0\" y1=\"266.0\" x2=\"206.0\" y2=\"266.0\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"56.0\" y1=\"416.0\" x2=\"56.0\" y2=\"26.0\" stroke=\"currentColor\" stroke-opacity=\".6\"/><line x1=\"56.0\" y1=\"386.0\" x2=\"182.0\" y2=\"134.0\" stroke=\"#ef4444\" stroke-width=\"2\"/><polyline points=\"62.0,138.8 63.1,142.5 64.1,146.2 65.2,149.8 66.2,153.3 67.2,156.8 68.3,160.2 69.3,163.5 70.4,166.7 71.5,169.8 72.5,172.9 73.5,175.9 74.6,178.9 75.7,181.7 76.7,184.5 77.8,187.2 78.8,189.9 79.8,192.4 80.9,194.9 82.0,197.4 83.0,199.7 84.1,202.0 85.1,204.2 86.2,206.3 87.2,208.4 88.2,210.3 89.3,212.2 90.3,214.1 91.4,215.8 92.4,217.5 93.5,219.1 94.6,220.7 95.6,222.1 96.7,223.5 97.7,224.8 98.8,226.1 99.8,227.3 100.9,228.3 101.9,229.4 103.0,230.3 104.0,231.2 105.0,232.0 106.1,232.7 107.2,233.4 108.2,234.0 109.2,234.5 110.3,234.9 111.3,235.3 112.4,235.6 113.5,235.8 114.5,235.9 115.6,236.0 116.6,236.0 117.7,235.9 118.7,235.8 119.8,235.5 120.8,235.2 121.9,234.9 122.9,234.4 124.0,233.9 125.0,233.3 126.0,232.6 127.1,231.9 128.2,231.1 129.2,230.2 130.2,229.2 131.3,228.2 132.4,227.1 133.4,225.9 134.4,224.7 135.5,223.3 136.6,221.9 137.6,220.4 138.7,218.9 139.7,217.3 140.8,215.6 141.8,213.8 142.9,212.0 143.9,210.1 144.9,208.1 146.0,206.0 147.1,203.9 148.1,201.7 149.2,199.4 150.2,197.0 151.3,194.6 152.3,192.1 153.4,189.5 154.4,186.8 155.5,184.1 156.5,181.3 157.5,178.5 158.6,175.5 159.7,172.5 160.7,169.4 161.8,166.2 162.8,163.0 163.9,159.7 164.9,156.3 166.0,152.8 167.0,149.3 168.1,145.7 169.1,142.0 170.1,138.3 171.2,134.4 172.2,130.5 173.3,126.6 174.4,122.5 175.4,118.4 176.4,114.2 177.5,109.9 178.6,105.6 179.6,101.2 180.7,96.7 181.7,92.1 182.8,87.5 183.8,82.8 184.9,78.0 185.9,73.1 187.0,68.2 188.0,63.2\" fill=\"none\" stroke=\"#3b82f6\" stroke-width=\"2.5\"/><circle cx=\"146.0\" cy=\"206.0\" r=\"4\" fill=\"#ef4444\"/><text x=\"152.0\" y=\"198.0\" font-size=\"12\" font-weight=\"bold\" fill=\"currentColor\">A</text><circle cx=\"116.0\" cy=\"266.0\" r=\"4\" fill=\"#ef4444\"/><circle cx=\"176.0\" cy=\"146.0\" r=\"4\" fill=\"#ef4444\"/><circle cx=\"56.0\" cy=\"386.0\" r=\"4\" fill=\"#ef4444\"/><text x=\"179.0\" y=\"170.0\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\">D1</text><text x=\"131.0\" y=\"62.0\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\">Cf</text></svg><p>1) Lis $f(3)$.<br>2) $D_1$ passe par $(2\\,;\\,0)$ et $(4\\,;\\,4)$. Que vaut $f'(3)$ ?<br>3) Détermine l'équation réduite de $D_1$.<br>4) Vérifie avec la formule $y=f'(3)(x-3)+f(3)$.</p>",
    "niveau": "Moyen",
    "correction": "<p>1) $A$ est à la hauteur 2 : $f(3)=2$.<br>2) De $(2\\,;\\,0)$ à $(4\\,;\\,4)$ : avancée 2, montée 4, donc $m=\\frac42=2$. Comme $D_1$ est la tangente en $A$, $f'(3)=2$.<br>3) $y=2x+p$. $D_1$ coupe l'axe des $y$ en $-4$ (ou : elle passe par $(2\\,;\\,0)$ donc $0=4+p$, $p=-4$). <strong>$D_1 : y=2x-4$.</strong><br>4) $y=2(x-3)+2=2x-6+2=2x-4$ ✓.</p>"
   },
   {
    "aide": "$m=\\dfrac{y_B-y_A}{x_B-x_A}$, puis remplace un point pour trouver $p$.",
    "enonce": "<p>Détermine l'équation réduite de chaque droite.<br>a) $D$ passe par $A(1\\,;\\,2)$ et $B(3\\,;\\,8)$.<br>b) $D'$ passe par $C(0\\,;\\,5)$ et $E(4\\,;\\,1)$.<br>c) $D''$ est horizontale et passe par $F(2\\,;\\,-3)$.</p>",
    "niveau": "Moyen",
    "correction": "<p>a) $m=\\frac{8-2}{3-1}=3$. $2=3\\times1+p$ donc $p=-1$ : <strong>$y=3x-1$</strong>.<br>b) $m=\\frac{1-5}{4-0}=-1$. $C$ est sur l'axe des $y$ donc $p=5$ : <strong>$y=-x+5$</strong>.<br>c) Pente 0 : <strong>$y=-3$</strong>.</p>"
   },
   {
    "aide": "Pour $-10x+3$ : racine $0{,}3$ ; signe de $a=-10$ après la racine.",
    "enonce": "<p><strong>Ex 2 de ta feuille.</strong> Soit $f(x)=-5x^2+3x-5$ sur $[-5\\,;\\,5]$. Étudie les variations de $f$ et dresse le tableau (avec les valeurs de $f$).</p>",
    "niveau": "Moyen",
    "correction": "<p>① $f'(x)=-10x+3$. ② $-10x+3=0 \\iff x=0{,}3$. Comme $-10<0$ : $f'>0$ pour $x<0{,}3$ et $f'<0$ pour $x>0{,}3$. ③ $f(-5)=-145$ ; $f(0{,}3)=-4{,}55$ ; $f(5)=-115$.</p><table style=\"border-collapse:collapse;margin:10px auto;text-align:center\"><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$x$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$-5$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0{,}3$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$5$</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(x)$</th><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$+$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$-$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$-145$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">↗</td><td style=\"border:1px solid currentColor;padding:5px 11px\"><strong>$-4{,}55$</strong></td><td style=\"border:1px solid currentColor;padding:5px 11px\">↘</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$-115$</td></tr></table><p>$f$ est croissante sur $[-5\\,;\\,0{,}3]$ puis décroissante sur $[0{,}3\\,;\\,5]$. Maximum $-4{,}55$ en $x=0{,}3$.</p>"
   },
   {
    "aide": "Pas besoin de $\\Delta$ : $f'$ est une droite, une seule racine.",
    "enonce": "<p>Soit $f(x)=x^2-4x+1$ sur $[-1\\,;\\,5]$. Dresse le tableau de variations et donne le minimum.</p>",
    "niveau": "Moyen",
    "correction": "<p>$f'(x)=2x-4$, racine $x=2$, $a=2>0$ : $f'<0$ avant 2, $f'>0$ après. $f(-1)=1+4+1=6$ ; $f(2)=4-8+1=-3$ ; $f(5)=25-20+1=6$.</p><table style=\"border-collapse:collapse;margin:10px auto;text-align:center\"><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$x$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$-1$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$2$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$5$</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(x)$</th><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$-$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$+$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$6$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">↘</td><td style=\"border:1px solid currentColor;padding:5px 11px\"><strong>$-3$</strong></td><td style=\"border:1px solid currentColor;padding:5px 11px\">↗</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$6$</td></tr></table><p>Minimum $-3$ atteint en $x=2$ ; maximum $6$ atteint en $x=-1$ et en $x=5$ (aux bornes).</p>"
   },
   {
    "aide": "Pour factoriser : $3x^2-3=3(x^2-1)$ puis identité $a^2-b^2$.",
    "enonce": "<p>Soit $f(x)=x^3-3x$ sur $[-2\\,;\\,2]$.<br>1) Calcule $f'(x)$ et factorise-la.<br>2) Étudie son signe et dresse le tableau de variations.<br>3) Donne les extrema locaux, puis le maximum et le minimum de $f$ sur $[-2\\,;\\,2]$.</p>",
    "niveau": "Difficile",
    "correction": "<p>1) $f'(x)=3x^2-3=3(x^2-1)=3(x-1)(x+1)$. Racines $-1$ et $1$.<br>2) $a=3>0$ : $f'>0$ à l'extérieur des racines, $f'<0$ entre $-1$ et $1$. $f(-2)=-2$ ; $f(-1)=2$ ; $f(1)=-2$ ; $f(2)=2$.</p><table style=\"border-collapse:collapse;margin:10px auto;text-align:center\"><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$x$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$-2$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$-1$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$1$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$2$</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(x)$</th><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$+$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$-$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$+$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$-2$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">↗</td><td style=\"border:1px solid currentColor;padding:5px 11px\"><strong>$2$</strong></td><td style=\"border:1px solid currentColor;padding:5px 11px\">↘</td><td style=\"border:1px solid currentColor;padding:5px 11px\"><strong>$-2$</strong></td><td style=\"border:1px solid currentColor;padding:5px 11px\">↗</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$2$</td></tr></table><p>3) Maximum local $2$ en $x=-1$ ; minimum local $-2$ en $x=1$. Sur tout l'intervalle : maximum $2$ (atteint en $-1$ et en $2$), minimum $-2$ (atteint en $-2$ et en $1$).</p>"
   },
   {
    "aide": "Garde en tête : $f'$ parle de la pente, $f$ parle de la hauteur.",
    "enonce": "<p>Vrai ou faux ? Justifie.<br>a) Si $f$ est croissante sur $I$, alors $f'(x)\\geqslant0$ sur $I$.<br>b) Si $f'(c)=0$, alors $f$ a un extremum en $c$.<br>c) Si $f'(x)<0$ sur $I$, alors $f$ est décroissante sur $I$.<br>d) $f(2)=5$ signifie que la pente de la tangente en 2 vaut 5.<br>e) Si $f'(x)>0$ sur $I$, alors $f(x)>0$ sur $I$.</p>",
    "niveau": "Facile",
    "correction": "<p>a) <strong>Vrai</strong> (propriété 3.1).<br>b) <strong>Faux</strong> : $x^3$ en 0, $f'(0)=0$ mais pas d'extremum ($f'$ ne change pas de signe).<br>c) <strong>Vrai</strong> (strictement décroissante).<br>d) <strong>Faux</strong> : $f(2)=5$ veut dire que le point est à la hauteur 5. La pente, c'est $f'(2)$.<br>e) <strong>Faux</strong> : $f'>0$ dit que $f$ monte, pas qu'elle est positive. Ex. $f(x)=x-10$ a $f'=1>0$ mais $f<0$ près de 0.</p>"
   },
   {
    "aide": "Pas de panique : c'est la méthode des 3 étapes + la formule de la tangente.",
    "enonce": "<p><strong>Évaluation blanche (20 pts, ~25 min).</strong> Soit $f(x)=2x^3-3x^2-12x+5$ sur $[-2\\,;\\,4]$.<br>1) Calcule $f'(x)$ et montre que $f'(x)=6(x-2)(x+1)$. <em>(3 pts)</em><br>2) Étudie le signe de $f'(x)$. <em>(4 pts)</em><br>3) Dresse le tableau de variations de $f$ avec les valeurs. <em>(4 pts)</em><br>4) Donne les extrema locaux de $f$. <em>(3 pts)</em><br>5) Détermine l'équation de la tangente à $C_f$ au point d'abscisse 0. <em>(3 pts)</em><br>6) Calcule $f(3)$ et $f'(3)$ et explique en une phrase ce que représente chacun. <em>(3 pts)</em></p>",
    "niveau": "Difficile",
    "correction": "<p>1) $f'(x)=6x^2-6x-12$. Et $6(x-2)(x+1)=6(x^2-x-2)=6x^2-6x-12$ ✓.<br>2) Racines $2$ et $-1$. $a=6>0$ : $f'>0$ sur $[-2\\,;\\,-1[$, $f'<0$ sur $]-1\\,;\\,2[$, $f'>0$ sur $]2\\,;\\,4]$.<br>3) $f(-2)=-16-12+24+5=1$ ; $f(-1)=-2-3+12+5=12$ ; $f(2)=16-12-24+5=-15$ ; $f(4)=128-48-48+5=37$.</p><table style=\"border-collapse:collapse;margin:10px auto;text-align:center\"><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$x$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$-2$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$-1$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$2$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$4$</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f'(x)$</th><td style=\"border:1px solid currentColor;padding:5px 11px\"></td><td style=\"border:1px solid currentColor;padding:5px 11px\">$+$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$-$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$0$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$+$</td><td style=\"border:1px solid currentColor;padding:5px 11px\"></td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 11px\">$f$</th><td style=\"border:1px solid currentColor;padding:5px 11px\">$1$</td><td style=\"border:1px solid currentColor;padding:5px 11px\">↗</td><td style=\"border:1px solid currentColor;padding:5px 11px\"><strong>$12$</strong></td><td style=\"border:1px solid currentColor;padding:5px 11px\">↘</td><td style=\"border:1px solid currentColor;padding:5px 11px\"><strong>$-15$</strong></td><td style=\"border:1px solid currentColor;padding:5px 11px\">↗</td><td style=\"border:1px solid currentColor;padding:5px 11px\">$37$</td></tr></table><p>4) Maximum local $12$ en $x=-1$ ; minimum local $-15$ en $x=2$.<br>5) $f(0)=5$ ; $f'(0)=-12$. $y=-12(x-0)+5$, soit <strong>$y=-12x+5$</strong>.<br>6) $f(3)=54-27-36+5=-4$ : le point d'abscisse 3 est à la hauteur $-4$ (sous l'axe). $f'(3)=54-18-12=24$ : la tangente y monte avec une pente de 24 (la courbe est très raide).</p>"
   }
  ]
 }
});
