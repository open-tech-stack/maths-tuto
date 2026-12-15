---
type: exercices
slug: exercices-vecteurs
titre: "Fiche d'exercices : vecteurs et points du plan"
soustitre: "Entraînement progressif — corrigés détaillés"
---

Chaque exercice est suivi de sa correction. Cherche d'abord seul(e), puis compare ta démarche à la correction.

# Vecteurs, Chasles et milieux

::: {.exercice titre="Lecture sur une grille"}
Dans la base $(\vec i,\vec j)$ représentée ci-dessous (un carreau = une unité), on considère les vecteurs $\overrightarrow{AB}$, $\overrightarrow{CD}$ et $\overrightarrow{EF}$.

![Vecteurs sur une grille.](grille-vecteurs){width=60%}

a) Lire les coordonnées de $\overrightarrow{AB}$, $\overrightarrow{CD}$ et $\overrightarrow{EF}$.

b) Calculer les coordonnées de $\overrightarrow{AB}+\overrightarrow{CD}$ et de $\overrightarrow{AB}-\overrightarrow{EF}$.

c) Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont-ils colinéaires ?
:::

::: solution
a) $\overrightarrow{AB}(3\,;2)$, $\overrightarrow{CD}(-2\,;-1)$ et $\overrightarrow{EF}(0\,;-3)$.

b) $\overrightarrow{AB}+\overrightarrow{CD}(3-2\,;\,2-1)=(1\,;1)$ et $\overrightarrow{AB}-\overrightarrow{EF}(3-0\,;\,2+3)=(3\,;5)$.

c) $3\times(-1)-(-2)\times 2=-3+4=1\neq0$ : ils ne sont pas colinéaires.
:::

::: {.exercice titre="Un seul vecteur"}
Pour tous points $A$, $B$, $C$, $D$, $M$, écrire chaque expression sous la forme d'un seul vecteur :
a) $\overrightarrow{AB}+\overrightarrow{BD}$ ;
b) $\overrightarrow{CD}-\overrightarrow{CB}$ ;
c) $\overrightarrow{AB}+\overrightarrow{CD}+\overrightarrow{BC}$ ;
d) $\overrightarrow{MA}-\overrightarrow{MB}$.
:::

::: solution
a) $\overrightarrow{AD}$ (Chasles).

b) $\overrightarrow{CD}-\overrightarrow{CB}=\overrightarrow{CD}+\overrightarrow{BC}=\overrightarrow{BC}+\overrightarrow{CD}=\overrightarrow{BD}$.

c) On réordonne : $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}=\overrightarrow{AD}$.

d) $\overrightarrow{MA}-\overrightarrow{MB}=\overrightarrow{MA}+\overrightarrow{BM}=\overrightarrow{BM}+\overrightarrow{MA}=\overrightarrow{BA}$.
:::

::: {.exercice titre="Triangle des milieux"}
Soit $ABC$ un triangle. $I$, $J$, $K$ sont les milieux respectifs de $[AB]$, $[BC]$ et $[CA]$. Montrer que $\overrightarrow{AI}=\overrightarrow{KJ}$. Que peut-on en déduire pour le quadrilatère $AIJK$ ?
:::

::: solution
$\overrightarrow{AI}=\tfrac12\overrightarrow{AB}$. Par ailleurs :
$$\overrightarrow{KJ}=\overrightarrow{KC}+\overrightarrow{CJ}=\tfrac12\overrightarrow{AC}+\tfrac12\overrightarrow{CB}=\tfrac12\left(\overrightarrow{AC}+\overrightarrow{CB}\right)=\tfrac12\overrightarrow{AB}.$$
Donc $\overrightarrow{AI}=\overrightarrow{KJ}$, ce qui signifie que $AIJK$ est un parallélogramme.
:::

::: {.exercice titre="Vrai ou faux ?"}
Justifier chaque réponse.
a) Le vecteur nul est colinéaire à tout vecteur.
b) Si $\overrightarrow{AB}=2\,\overrightarrow{CD}$, alors $ABDC$ est un parallélogramme.
c) Pour tous vecteurs $\vec u$ et $\vec v$, $\|\vec u+\vec v\|=\|\vec u\|+\|\vec v\|$.
:::

::: solution
a) **Vrai** : $\vec 0=0\times\vec u$ pour tout vecteur $\vec u$.

b) **Faux** : on obtient seulement $(AB)\parallel(CD)$ avec $AB=2\,CD$. Pour un parallélogramme $ABDC$, il faudrait $\overrightarrow{AB}=\overrightarrow{CD}$.

c) **Faux** en général. Exemple : $\vec v=-\vec u\neq\vec 0$ donne $\|\vec u+\vec v\|=0$ alors que $\|\vec u\|+\|\vec v\|=2\|\vec u\|>0$. L'égalité n'est vraie que si $\vec u$ et $\vec v$ ont même direction et même sens.
:::

# Colinéarité et alignement

::: {.exercice titre="Un point sur une droite"}
Soit $ABC$ un triangle et $M$ le point défini par $\overrightarrow{AM}=\tfrac13\overrightarrow{AB}+\tfrac23\overrightarrow{AC}$. Montrer que $M$ appartient à la droite $(BC)$.
:::

::: solution
$\overrightarrow{BM}=\overrightarrow{BA}+\overrightarrow{AM}=-\overrightarrow{AB}+\tfrac13\overrightarrow{AB}+\tfrac23\overrightarrow{AC}=-\tfrac23\overrightarrow{AB}+\tfrac23\overrightarrow{AC}=\tfrac23\overrightarrow{BC}$.
Les vecteurs $\overrightarrow{BM}$ et $\overrightarrow{BC}$ sont colinéaires : $B$, $M$, $C$ sont alignés.
:::

::: {.exercice titre="Un paramètre"}
Déterminer les réels $m$ pour lesquels $\vec u(m+1\,;2)$ et $\vec v(3\,;m)$ sont colinéaires.
:::

::: solution
Le déterminant est $(m+1)m-2\times3=m^2+m-6=(m+3)(m-2)$. Il est nul pour $m=-3$ ou $m=2$.

Vérification : pour $m=2$, $\vec u(3\,;2)=\vec v$ ; pour $m=-3$, $\vec u(-2\,;2)$ et $\vec v(3\,;-3)=-\tfrac32\vec u$.
:::

::: {.exercice titre="Alignement en coordonnées"}
Dans un repère, $A(-1\,;3)$, $B(1\,;1)$ et $C(4\,;-2)$. Ces points sont-ils alignés ?
:::

::: solution
$\overrightarrow{AB}(2\,;-2)$ et $\overrightarrow{AC}(5\,;-5)$. Le déterminant vaut $2\times(-5)-5\times(-2)=-10+10=0$. Les vecteurs sont colinéaires, donc $A$, $B$, $C$ sont alignés.
:::

# Mesure algébrique

::: {.exercice titre="Sur un axe"}
Sur un axe, on donne $A(-4)$, $B(2)$ et $C(7)$.
a) Calculer $\overline{AB}$, $\overline{BC}$ et $\overline{AC}$ et vérifier la relation de Chasles.
b) Déterminer l'abscisse du point $M$ tel que $\overline{AM}=\tfrac12\overline{AB}$. Que représente $M$ ?
:::

::: solution
a) $\overline{AB}=2-(-4)=6$, $\overline{BC}=7-2=5$, $\overline{AC}=7-(-4)=11$ et $6+5=11$.

b) $x_M-(-4)=\tfrac12\times6=3$, donc $x_M=-1$. C'est le milieu de $[AB]$ : $\dfrac{-4+2}{2}=-1$.
:::

::: {.exercice titre="Une équation"}
Sur un axe, $A(1)$ et $B(5)$. Déterminer le point $M$ tel que $\overline{MA}=-3\,\overline{MB}$.
:::

::: solution
Avec $x=x_M$ : $1-x=-3(5-x)$, soit $1-x=-15+3x$, d'où $16=4x$ et $x=4$.

Vérification : $\overline{MA}=1-4=-3$ et $\overline{MB}=5-4=1$, donc $\overline{MA}=-3\,\overline{MB}$.
:::

# Coordonnées et distances

::: {.exercice titre="Quatrième sommet"}
Dans un repère, $A(1\,;2)$, $B(4\,;3)$ et $C(5\,;6)$. Déterminer $D$ pour que $ABCD$ soit un parallélogramme.
:::

::: solution
$\overrightarrow{AB}=\overrightarrow{DC}$ avec $\overrightarrow{AB}(3\,;1)$ et $\overrightarrow{DC}(5-x_D\,;\,6-y_D)$. Donc $x_D=2$ et $y_D=5$ : $D(2\,;5)$.
:::

::: {.exercice titre="Symétrique d'un point"}
Dans un repère, $A(2\,;3)$ et $I(-1\,;1)$. Déterminer les coordonnées du symétrique $B$ de $A$ par rapport à $I$.
:::

::: solution
$I$ est le milieu de $[AB]$ : $\dfrac{2+x_B}{2}=-1$ et $\dfrac{3+y_B}{2}=1$. Donc $x_B=-4$ et $y_B=-1$ : $B(-4\,;-1)$.
:::

::: {.exercice titre="Un carré ?"}
Dans un repère orthonormé, on donne $A(2\,;1)$, $B(5\,;2)$, $C(4\,;5)$ et $D(1\,;4)$. Montrer que $ABCD$ est un carré.
:::

::: solution
$\overrightarrow{AB}(3\,;1)$ et $\overrightarrow{DC}(3\,;1)$ : $ABCD$ est un parallélogramme.

$AB^2=3^2+1^2=10$ et $AD^2=(-1)^2+3^2=10$ : deux côtés consécutifs sont égaux, c'est un losange.

$AC^2=2^2+4^2=20$ et $BD^2=(-4)^2+2^2=20$ : les diagonales sont égales, c'est un rectangle.

Un quadrilatère à la fois losange et rectangle est un carré.
:::
