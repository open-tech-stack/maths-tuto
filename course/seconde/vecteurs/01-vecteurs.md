---
chapitre: 1
slug: vecteurs
titre: "Vecteurs du plan"
---

Le plan est l'ensemble des points d'une feuille « sans bord ». Pour décrire un déplacement (« aller de $A$ vers $B$ »), il ne suffit pas de connaître la distance : il faut aussi la **direction** et le **sens**. C'est exactement ce que mesure un vecteur.

# Bipoints et vecteurs

::: {.definition titre="Bipoint"}
Un *bipoint* est un couple $(A,B)$ de points du plan. $A$ est son *origine* et $B$ son *extrémité*.
:::

::: {.definition titre="Bipoints équipollents"}
Deux bipoints $(A,B)$ et $(C,D)$ sont *équipollents* lorsque $ABDC$ est un parallélogramme, éventuellement aplati. Cela revient à dire que les segments $[AD]$ et $[BC]$ ont le même milieu.
:::

![Les bipoints $(A,B)$ et $(C,D)$ sont équipollents : $ABDC$ est un parallélogramme de centre $I$.](equipollence){width=55%}

::: {.definition titre="Vecteur"}
L'ensemble de tous les bipoints équipollents à $(A,B)$ est un *vecteur*, noté $\overrightarrow{AB}$. Chaque bipoint de cet ensemble est un *représentant* de ce vecteur. On note aussi un vecteur par une lettre surmontée d'une flèche : $\vec u$, $\vec v$, …
:::

Un vecteur $\overrightarrow{AB}$ ($A \neq B$) est caractérisé par trois données :

- sa **direction** : celle de la droite $(AB)$ ;
- son **sens** : de $A$ vers $B$ ;
- sa **norme** : la longueur $AB$, notée $\|\overrightarrow{AB}\|$.

Le **vecteur nul**, noté $\vec 0$, est le vecteur $\overrightarrow{AA}$ ; il est le même pour tout point $A$ et sa norme est $0$. L'**opposé** de $\overrightarrow{AB}$ est $\overrightarrow{BA}$ : on écrit $\overrightarrow{BA}=-\overrightarrow{AB}$.

::: {.propriete titre="Égalité de deux vecteurs"}
Pour quatre points $A$, $B$, $C$, $D$, les trois propositions suivantes sont équivalentes :

- $\overrightarrow{AB}=\overrightarrow{CD}$ ;
- $ABDC$ est un parallélogramme (éventuellement aplati) ;
- $[AD]$ et $[BC]$ ont le même milieu.
:::

::: {.propriete titre="Représentant d'origine donnée"}
Pour tout vecteur $\vec u$ et tout point $M$, il existe un **unique** point $N$ tel que $\overrightarrow{MN}=\vec u$.
:::

::: {.exemple}
Si $ABCD$ est un parallélogramme, alors $\overrightarrow{AB}=\overrightarrow{DC}$ et $\overrightarrow{AD}=\overrightarrow{BC}$.
:::

::: attention
Deux vecteurs de même norme ne sont pas forcément égaux : il faut aussi la même direction **et** le même sens.
:::

# Somme de deux vecteurs

::: {.definition titre="Somme de deux vecteurs"}
Soient $\vec u$ et $\vec v$ deux vecteurs. On choisit un point $A$, puis $B$ tel que $\overrightarrow{AB}=\vec u$, puis $C$ tel que $\overrightarrow{BC}=\vec v$. La somme $\vec u+\vec v$ est le vecteur $\overrightarrow{AC}$. Ce vecteur ne dépend pas du choix de $A$.
:::

::: {.theoreme titre="Relation de Chasles"}
Pour tous points $A$, $B$, $C$ du plan :
$$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}.$$
:::

![Relation de Chasles : on « enchaîne » les vecteurs.](chasles){width=42%}

::: {.interactive component="ChaslesExplorer" fallback="chasles" titre="Explorer la relation de Chasles"}
Déplace les points $A$, $B$, $C$ et observe que $\overrightarrow{AB}+\overrightarrow{BC}$ reste égal à $\overrightarrow{AC}$.
:::

::: {.propriete titre="Règle du parallélogramme"}
$ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$.
:::

![Règle du parallélogramme.](parallelogramme-somme){width=48%}

::: demonstration
Si $ABCD$ est un parallélogramme, alors $\overrightarrow{AD}=\overrightarrow{BC}$. D'après la relation de Chasles :
$\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.
Réciproquement, si $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$, alors $\overrightarrow{AD}=\overrightarrow{AC}-\overrightarrow{AB}=\overrightarrow{BC}$, donc $ABCD$ est un parallélogramme.
:::

::: {.propriete titre="Règles de calcul"}
Pour tous vecteurs $\vec u$, $\vec v$, $\vec w$ :

- $\vec u+\vec v=\vec v+\vec u$ (commutativité) ;
- $(\vec u+\vec v)+\vec w=\vec u+(\vec v+\vec w)$ (associativité) ;
- $\vec u+\vec 0=\vec u$ ;
- $\overrightarrow{AB}+\overrightarrow{BA}=\vec 0$, donc $\overrightarrow{BA}=-\overrightarrow{AB}$.
:::

La **différence** de deux vecteurs est $\vec u-\vec v=\vec u+(-\vec v)$. En particulier, pour tous points $A$, $B$, $C$ :
$$\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{CA}=\overrightarrow{CB}.$$

::: {.theoreme titre="Milieu d'un segment"}
Soient $A$ et $B$ deux points. Les propositions suivantes sont équivalentes :

- $I$ est le milieu de $[AB]$ ;
- $\overrightarrow{AI}=\overrightarrow{IB}$ ;
- $\overrightarrow{IA}+\overrightarrow{IB}=\vec 0$.

De plus, si $I$ est le milieu de $[AB]$, alors pour tout point $M$ : $\overrightarrow{MA}+\overrightarrow{MB}=2\,\overrightarrow{MI}$.
:::

::: demonstration
Pour le dernier point, d'après Chasles, $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}$. En additionnant :
$\overrightarrow{MA}+\overrightarrow{MB}=2\,\overrightarrow{MI}+(\overrightarrow{IA}+\overrightarrow{IB})=2\,\overrightarrow{MI}$.
:::

::: methode
**Démontrer qu'un quadrilatère $ABCD$ est un parallélogramme.** On établit l'égalité $\overrightarrow{AB}=\overrightarrow{DC}$ (ou $\overrightarrow{AD}=\overrightarrow{BC}$), en utilisant la relation de Chasles pour transformer les hypothèses.
:::

::: {.exemple titre="Quatrième sommet"}
Soit $ABC$ un triangle et $D$ le point défini par $\overrightarrow{AD}=\overrightarrow{AB}+\overrightarrow{AC}$. D'après la règle du parallélogramme, $ABDC$ est un parallélogramme : $D$ est le point diamétralement opposé à $A$ dans ce parallélogramme.
:::

# Produit d'un vecteur par un réel

::: {.definition titre="Produit d'un vecteur par un réel"}
Soit $\vec u$ un vecteur non nul et $k$ un réel. Le vecteur $k\vec u$ est :

- de même direction que $\vec u$ ;
- de même sens que $\vec u$ si $k>0$, de sens contraire si $k<0$ ;
- de norme $\|k\vec u\|=|k|\,\|\vec u\|$.

Si $k=0$ ou si $\vec u=\vec 0$, alors $k\vec u=\vec 0$.
:::

![Quelques multiples d'un même vecteur $\vec u$.](produit-reel){width=45%}

::: {.propriete titre="Règles de calcul"}
Pour tous vecteurs $\vec u$, $\vec v$ et tous réels $k$, $k'$ :

- $k(\vec u+\vec v)=k\vec u+k\vec v$ ;
- $(k+k')\vec u=k\vec u+k'\vec u$ ;
- $k(k'\vec u)=(kk')\vec u$ ;
- $k\vec u=\vec 0 \iff k=0$ ou $\vec u=\vec 0$.
:::

# Colinéarité

::: {.definition titre="Vecteurs colinéaires"}
Deux vecteurs $\vec u$ et $\vec v$ sont *colinéaires* lorsqu'ils ont la même direction. Si $\vec u\neq\vec 0$, cela équivaut à : il existe un réel $k$ tel que $\vec v=k\vec u$. Le vecteur nul est colinéaire à tout vecteur.
:::

![Des vecteurs colinéaires à $\vec u$ : leurs supports sont parallèles (ici confondus).](colineaires){width=62%}

::: {.theoreme titre="Alignement et parallélisme"}
Soient $A$, $B$, $C$, $D$ quatre points, avec $A\neq B$ et $C\neq D$.

- $A$, $B$, $C$ sont alignés $\iff$ $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires ;
- $(AB)\parallel(CD)$ $\iff$ $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.
:::

::: methode
**Prouver un alignement ou un parallélisme.** On exprime deux vecteurs en fonction de deux vecteurs de référence (par exemple $\overrightarrow{AB}$ et $\overrightarrow{AC}$), puis on montre que l'un est un multiple de l'autre.
:::

::: {.theoreme titre="Théorème de la droite des milieux"}
Dans un triangle $ABC$, si $I$ est le milieu de $[AB]$ et $J$ le milieu de $[AC]$, alors $\overrightarrow{IJ}=\dfrac12\overrightarrow{BC}$. Donc $(IJ)\parallel(BC)$ et $IJ=\dfrac12 BC$.
:::

![Droite des milieux.](milieux){width=42%}

::: demonstration
Comme $I$ est le milieu de $[AB]$, $\overrightarrow{IA}=\tfrac12\overrightarrow{BA}$ ; comme $J$ est le milieu de $[AC]$, $\overrightarrow{AJ}=\tfrac12\overrightarrow{AC}$. D'après Chasles :
$$\overrightarrow{IJ}=\overrightarrow{IA}+\overrightarrow{AJ}=\tfrac12\overrightarrow{BA}+\tfrac12\overrightarrow{AC}=\tfrac12\left(\overrightarrow{BA}+\overrightarrow{AC}\right)=\tfrac12\overrightarrow{BC}.$$
:::

::: retenir
- $\overrightarrow{AB}=\overrightarrow{CD}\iff ABDC$ parallélogramme.
- Chasles : $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.
- $I$ milieu de $[AB]\iff\overrightarrow{IA}+\overrightarrow{IB}=\vec 0$.
- $\vec u$ et $\vec v$ colinéaires $\iff$ l'un est multiple de l'autre.
- Alignement : $\overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires. Parallélisme : $\overrightarrow{AB}$ et $\overrightarrow{CD}$ colinéaires.
:::

# Exercices

::: {.exercice titre="Simplifier une somme"}
Soit $ABCD$ un parallélogramme de centre $I$. Simplifier :

a) $\overrightarrow{AB}+\overrightarrow{CD}$ ;

b) $\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{CB}$ ;

c) $\overrightarrow{IA}+\overrightarrow{IC}$.
:::

::: solution

a) $\overrightarrow{CD}=\overrightarrow{BA}$, donc $\overrightarrow{AB}+\overrightarrow{CD}=\overrightarrow{AB}+\overrightarrow{BA}=\vec 0$.

b) $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$ (règle du parallélogramme), donc la somme vaut $\overrightarrow{AC}+\overrightarrow{CB}=\overrightarrow{AB}$.

c) $I$ est le milieu de $[AC]$ : $\overrightarrow{IA}+\overrightarrow{IC}=\vec 0$.
:::

::: {.exercice titre="Chasles"}
Pour quatre points $A$, $B$, $C$, $D$ quelconques, simplifier :

a) $\overrightarrow{AB}+\overrightarrow{CD}+\overrightarrow{BC}+\overrightarrow{DA}$ ;

b) $\overrightarrow{AC}-\overrightarrow{BC}+\overrightarrow{BD}$.
:::

::: solution

a) On regroupe : $(\overrightarrow{AB}+\overrightarrow{BC})+(\overrightarrow{CD}+\overrightarrow{DA})=\overrightarrow{AC}+\overrightarrow{CA}=\vec 0$.

b) $\overrightarrow{AC}-\overrightarrow{BC}=\overrightarrow{AC}+\overrightarrow{CB}=\overrightarrow{AB}$, puis $\overrightarrow{AB}+\overrightarrow{BD}=\overrightarrow{AD}$.
:::

::: {.exercice titre="Parallèles"}
Soit $ABC$ un triangle. On place $M$ et $N$ tels que $\overrightarrow{AM}=\tfrac23\overrightarrow{AB}$ et $\overrightarrow{AN}=\tfrac23\overrightarrow{AC}$. Montrer que $(MN)\parallel(BC)$.
:::

::: solution
$\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}=\tfrac23\overrightarrow{AC}-\tfrac23\overrightarrow{AB}=\tfrac23\left(\overrightarrow{AC}-\overrightarrow{AB}\right)=\tfrac23\overrightarrow{BC}$.
Les vecteurs $\overrightarrow{MN}$ et $\overrightarrow{BC}$ sont colinéaires : $(MN)\parallel(BC)$.
:::

::: {.exercice titre="Alignement"}
Soit $ABC$ un triangle, $I$ le milieu de $[BC]$ et $P$ le point tel que $\overrightarrow{AP}=\overrightarrow{AB}+\overrightarrow{AC}$. Montrer que $A$, $I$, $P$ sont alignés.
:::

::: solution
Comme $I$ est le milieu de $[BC]$, $\overrightarrow{AB}+\overrightarrow{AC}=2\,\overrightarrow{AI}$ (propriété du milieu avec $M=A$). Donc $\overrightarrow{AP}=2\,\overrightarrow{AI}$ : les vecteurs $\overrightarrow{AI}$ et $\overrightarrow{AP}$ sont colinéaires, donc $A$, $I$, $P$ sont alignés. De plus $I$ est le milieu de $[AP]$.
:::

::: {.exercice titre="Un parallélogramme caché"}
Soit $ABCD$ un parallélogramme et $E$ le symétrique de $D$ par rapport à $C$. Montrer que $\overrightarrow{BE}=\overrightarrow{AC}$, puis que $ACEB$ est un parallélogramme.
:::

::: solution
$C$ est le milieu de $[DE]$, donc $\overrightarrow{CE}=\overrightarrow{DC}$. Comme $ABCD$ est un parallélogramme, $\overrightarrow{DC}=\overrightarrow{AB}$ et $\overrightarrow{BC}=\overrightarrow{AD}$. Alors :
$$\overrightarrow{BE}=\overrightarrow{BC}+\overrightarrow{CE}=\overrightarrow{AD}+\overrightarrow{AB}=\overrightarrow{AC}.$$
L'égalité $\overrightarrow{AC}=\overrightarrow{BE}$ signifie que $ACEB$ est un parallélogramme.
:::

::: {.exercice titre="Vrai ou faux ?"}
Justifier chaque réponse.

a) Deux vecteurs égaux ont la même norme.

b) Si $\|\vec u\|=\|\vec v\|$, alors $\vec u=\vec v$.

c) Si $\overrightarrow{AB}=\overrightarrow{CD}$, alors $ABCD$ est un parallélogramme.
:::

::: solution

a) **Vrai** : deux vecteurs égaux ont la même longueur, direction et sens.

b) **Faux** : deux vecteurs opposés $\vec u$ et $-\vec u$ ont la même norme sans être égaux.

c) **Faux en général** : l'égalité $\overrightarrow{AB}=\overrightarrow{CD}$ signifie que $ABDC$ est un parallélogramme (éventuellement aplati). Le quadrilatère $ABCD$ est, lui, croisé.
:::
