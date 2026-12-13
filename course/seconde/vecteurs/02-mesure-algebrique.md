---
chapitre: 2
slug: mesure-algebrique
titre: "Mesure algébrique"
---

Sur une droite, un déplacement n'a que deux sens possibles. Il suffit alors d'un nombre **signé** pour le décrire complètement : sa valeur absolue donne la distance, son signe donne le sens. C'est la mesure algébrique.

# Axe et abscisse

::: {.definition titre="Axe"}
Un *axe* est une droite munie d'un point $O$ (l'*origine*) et d'un vecteur $\vec i$ non nul qui la dirige, choisi comme unité de longueur : $\|\vec i\|=1$. On le note $(O\,;\vec i)$.
:::

::: {.propriete titre="Abscisse d'un point"}
Pour tout point $M$ de l'axe $(O\,;\vec i)$, il existe un unique réel $x$ tel que $\overrightarrow{OM}=x\,\vec i$. Ce réel est l'*abscisse* de $M$ ; on note $M(x)$.
:::

# Mesure algébrique

::: {.definition titre="Mesure algébrique"}
Soient $A$ et $B$ deux points de l'axe $(O\,;\vec i)$. Il existe un unique réel, noté $\overline{AB}$, tel que
$$\overrightarrow{AB}=\overline{AB}\;\vec i.$$
Ce réel est la *mesure algébrique* de $\overrightarrow{AB}$ sur l'axe.
:::

Le signe de $\overline{AB}$ indique le sens : $\overline{AB}>0$ si $\overrightarrow{AB}$ a le même sens que $\vec i$, et $\overline{AB}<0$ sinon. Sa valeur absolue est la distance : $|\overline{AB}|=AB$.

::: {.theoreme titre="Calcul avec les abscisses"}
Si $A$ a pour abscisse $a$ et $B$ pour abscisse $b$, alors
$$\overline{AB}=b-a\qquad\text{et}\qquad AB=|b-a|.$$
:::

::: demonstration
D'après Chasles, $\overrightarrow{AB}=\overrightarrow{AO}+\overrightarrow{OB}=-a\,\vec i+b\,\vec i=(b-a)\,\vec i$. Donc $\overline{AB}=b-a$, et $AB=\|\overrightarrow{AB}\|=|b-a|\,\|\vec i\|=|b-a|$.
:::

![Sur l'axe, $A(-3)$ et $B(4)$ : $\overline{AB}=4-(-3)=7$.](axe){width=75%}

::: {.propriete titre="Propriétés"}
Pour tous points $A$, $B$, $C$ de l'axe :

- $\overline{AB}=-\overline{BA}$ et $\overline{AA}=0$ ;
- **Chasles** : $\overline{AB}+\overline{BC}=\overline{AC}$ ;
- $\overline{AB}=\overline{CD}\iff\overrightarrow{AB}=\overrightarrow{CD}$ ;
- $\overline{AB}=0\iff A=B$.
:::

::: attention
Une distance est toujours positive ($AB\geq 0$), alors qu'une mesure algébrique est signée. Ne pas écrire $AB=-3$ : on écrit $\overline{AB}=-3$ et $AB=3$.
:::

# Milieu et partage d'un segment

::: {.theoreme titre="Abscisse du milieu"}
Soient $A(a)$ et $B(b)$. Le point $I$ est le milieu de $[AB]$ si et seulement si $\overline{AI}=\overline{IB}$, c'est-à-dire si son abscisse est
$$x_I=\dfrac{a+b}{2}.$$
:::

::: demonstration
$\overline{AI}=\overline{IB}\iff x_I-a=b-x_I\iff 2x_I=a+b$.
:::

::: {.theoreme titre="Partage dans un rapport donné"}
Soient $A(a)$, $B(b)$ deux points distincts et $\lambda$ un réel différent de $-1$. Il existe un unique point $M$ de l'axe tel que $\overline{AM}=\lambda\,\overline{MB}$, et son abscisse est
$$x_M=\dfrac{a+\lambda b}{1+\lambda}.$$
:::

::: demonstration
Posons $x=x_M$. L'égalité $\overline{AM}=\lambda\,\overline{MB}$ s'écrit $x-a=\lambda(b-x)$, soit $x(1+\lambda)=a+\lambda b$. Comme $1+\lambda\neq 0$, on obtient $x=\dfrac{a+\lambda b}{1+\lambda}$.
:::

::: {.exemple titre="Calcul d'un partage"}
Soient $A(-3)$ et $B(4)$. On cherche $M$ tel que $\overline{AM}=2\,\overline{MB}$. Ici $\lambda=2$ :
$$x_M=\dfrac{-3+2\times 4}{1+2}=\dfrac53.$$
Vérification : $\overline{AM}=\dfrac53+3=\dfrac{14}{3}$ et $\overline{MB}=4-\dfrac53=\dfrac73$, donc $\overline{AM}=2\,\overline{MB}$.
:::

::: methode
**Interpréter une valeur absolue comme une distance.** L'équation $|x-a|=r$ ($r\geq0$) exprime que le point $M(x)$ est à la distance $r$ du point $A(a)$ ; ses solutions sont $a-r$ et $a+r$. L'inéquation $|x-a|\leq r$ signifie $a-r\leq x\leq a+r$.
:::

# Théorème de Thalès

::: {.theoreme titre="Thalès et sa réciproque"}
Soient deux droites sécantes en $A$ ; $B$, $B'$ sont sur la première et $C$, $C'$ sur la seconde, tous distincts de $A$.

- Si $(BC)\parallel(B'C')$, alors il existe un réel $k$ tel que $\overline{AB'}=k\,\overline{AB}$, $\overline{AC'}=k\,\overline{AC}$ et $\overrightarrow{B'C'}=k\,\overrightarrow{BC}$.
- Réciproquement, si $\overline{AB'}=k\,\overline{AB}$ et $\overline{AC'}=k\,\overline{AC}$ avec le même réel $k$, alors $(BC)\parallel(B'C')$.
:::

![Thalès : ici $k=1{,}8$ et $(B'C')\parallel(BC)$.](thales){width=48%}

::: demonstration
Pour la réciproque : $\overrightarrow{B'C'}=\overrightarrow{AC'}-\overrightarrow{AB'}=k\,\overrightarrow{AC}-k\,\overrightarrow{AB}=k\,\overrightarrow{BC}$. Les vecteurs $\overrightarrow{B'C'}$ et $\overrightarrow{BC}$ sont colinéaires : $(B'C')\parallel(BC)$, et $B'C'=|k|\,BC$.
:::

::: retenir
- $\overline{AB}=b-a$ et $AB=|b-a|$ ; $\overline{AB}=-\overline{BA}$.
- Chasles : $\overline{AB}+\overline{BC}=\overline{AC}$.
- Milieu : $x_I=\dfrac{a+b}{2}$.
- $\overline{AM}=\lambda\,\overline{MB}\iff x_M=\dfrac{a+\lambda b}{1+\lambda}$ ($\lambda\neq-1$).
- $|x-a|=r$ : le point $M(x)$ est à la distance $r$ de $A(a)$.
:::

# Exercices

::: {.exercice titre="Mesures algébriques"}
Sur un axe, on donne $A(-2)$, $B(5)$ et $C(-7)$.

a) Calculer $\overline{AB}$, $\overline{BC}$ et $\overline{AC}$, puis vérifier la relation de Chasles.

b) Calculer l'abscisse du milieu de $[BC]$.
:::

::: solution

a) $\overline{AB}=5-(-2)=7$ ; $\overline{BC}=-7-5=-12$ ; $\overline{AC}=-7-(-2)=-5$. Vérification : $\overline{AB}+\overline{BC}=7+(-12)=-5=\overline{AC}$.

b) $x=\dfrac{5+(-7)}{2}=-1$.
:::

::: {.exercice titre="Partage"}
Soient $A(3)$ et $B(-5)$. Déterminer l'abscisse du point $M$ tel que $\overline{AM}=3\,\overline{MB}$, puis celle du point $N$ tel que $\overline{NA}=2\,\overline{NB}$.
:::

::: solution
Pour $M$ : $\lambda=3$ et $x_M=\dfrac{3+3\times(-5)}{1+3}=\dfrac{-12}{4}=-3$. Vérification : $\overline{AM}=-3-3=-6$ et $\overline{MB}=-5-(-3)=-2$, donc $-6=3\times(-2)$.

Pour $N$ : $3-x=2(-5-x)$, soit $3-x=-10-2x$, d'où $x=-13$. Vérification : $\overline{NA}=3+13=16$ et $\overline{NB}=-5+13=8$, donc $16=2\times 8$.
:::

::: {.exercice titre="Équations avec valeur absolue"}
Résoudre dans $\mathbb{R}$ : a) $|x-1|=3$ ; b) $|x+2|\leq 5$ ; c) $|x+3|=2\,|x-4|$.
:::

::: solution

a) Les points à la distance $3$ de $1$ : $x=-2$ ou $x=4$.

b) Les points à une distance au plus $5$ de $-2$ : $-7\leq x\leq 3$.

c) $|x+3|=2|x-4|$ équivaut à $x+3=2(x-4)$ ou $x+3=-2(x-4)$. Premier cas : $x=11$. Second cas : $3x=5$, soit $x=\dfrac53$. Les solutions sont $\dfrac53$ et $11$.
:::

::: {.exercice titre="Thalès"}
Dans un triangle $ABC$, $M\in[AB]$ et $N\in[AC]$ sont tels que $(MN)\parallel(BC)$. On donne $AM=4$, $AB=10$, $AC=15$ et $BC=12$. Calculer $AN$ et $MN$.
:::

::: solution
Le rapport est $k=\dfrac{AM}{AB}=\dfrac{4}{10}=\dfrac25$. Donc $AN=k\times AC=\dfrac25\times 15=6$ et $MN=k\times BC=\dfrac25\times 12=\dfrac{24}{5}=4{,}8$.
:::

::: {.exercice titre="Relation d'Euler"}
Soient $A$, $B$, $C$, $D$ quatre points d'un axe. Montrer que
$$\overline{AB}\cdot\overline{CD}+\overline{AC}\cdot\overline{DB}+\overline{AD}\cdot\overline{BC}=0.$$
:::

::: solution
Notons $a$, $b$, $c$, $d$ leurs abscisses. Alors :
$$(b-a)(d-c)+(c-a)(b-d)+(d-a)(c-b)$$
$$=(bd-bc-ad+ac)+(bc-cd-ab+ad)+(cd-bd-ac+ab)=0,$$
car tous les termes se compensent deux à deux.
:::
