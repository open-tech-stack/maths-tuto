---
type: td
slug: td-vecteurs
titre: "Travaux dirigés : vecteurs et points du plan"
soustitre: "Quatre problèmes guidés — corrigés détaillés"
---

Ces problèmes sont plus longs que les exercices du cours. Les questions sont guidées : chaque résultat sert pour la question suivante.

::: {.exercice nom="Problème" titre="Les milieux se cachent"}
Soit $ABC$ un triangle. On construit les points $D$, $E$, $F$ définis par
$$\overrightarrow{AD}=\overrightarrow{BC},\qquad \overrightarrow{BE}=\overrightarrow{CA},\qquad \overrightarrow{CF}=\overrightarrow{AB}.$$

1) Faire une figure.

2) Montrer que $\overrightarrow{AE}=-\overrightarrow{AD}$. Que peut-on en déduire pour le point $A$ ?

3) Montrer de même que $B$ est le milieu de $[EF]$ et $C$ le milieu de $[FD]$.

4) **Application numérique.** Dans un repère, $A(1\,;1)$, $B(5\,;2)$ et $C(3\,;5)$. Calculer les coordonnées de $D$, $E$, $F$ et vérifier que $A$ est le milieu de $[DE]$.

![Le triangle $ABC$ (en bleu) et le triangle $DEF$.](td-milieux){width=48%}
:::

::: solution
1) Voir la figure.

2) $\overrightarrow{AE}=\overrightarrow{AB}+\overrightarrow{BE}=\overrightarrow{AB}+\overrightarrow{CA}=\overrightarrow{CA}+\overrightarrow{AB}=\overrightarrow{CB}=-\overrightarrow{BC}=-\overrightarrow{AD}$. Les vecteurs $\overrightarrow{AD}$ et $\overrightarrow{AE}$ sont opposés : $A$ est le milieu de $[DE]$.

3) $\overrightarrow{BF}=\overrightarrow{BC}+\overrightarrow{CF}=\overrightarrow{BC}+\overrightarrow{AB}=\overrightarrow{AC}$ et $\overrightarrow{BE}=\overrightarrow{CA}=-\overrightarrow{AC}$. Donc $\overrightarrow{BE}=-\overrightarrow{BF}$ : $B$ est le milieu de $[EF]$. De la même façon, $\overrightarrow{CD}=\overrightarrow{CA}+\overrightarrow{AD}=\overrightarrow{CA}+\overrightarrow{BC}=\overrightarrow{BA}$ et $\overrightarrow{CF}=\overrightarrow{AB}=-\overrightarrow{BA}$, donc $\overrightarrow{CF}=-\overrightarrow{CD}$ : $C$ est le milieu de $[FD]$.

4) $\overrightarrow{BC}(-2\,;3)$ donc $D(1-2\,;\,1+3)=(-1\,;4)$. $\overrightarrow{CA}(-2\,;-4)$ donc $E(5-2\,;\,2-4)=(3\,;-2)$. $\overrightarrow{AB}(4\,;1)$ donc $F(3+4\,;\,5+1)=(7\,;6)$.

Le milieu de $[DE]$ est $\left(\dfrac{-1+3}{2}\,;\dfrac{4-2}{2}\right)=(1\,;1)=A$. On vérifie aussi $B$ : $\left(\dfrac{3+7}{2}\,;\dfrac{-2+6}{2}\right)=(5\,;2)$, et $C$ : $\left(\dfrac{7-1}{2}\,;\dfrac{6+4}{2}\right)=(3\,;5)$.
:::

::: {.exercice nom="Problème" titre="Quadrilatère quelconque"}
Soit $ABCD$ un quadrilatère quelconque. $I$, $J$, $K$, $L$ sont les milieux respectifs de $[AB]$, $[BC]$, $[CD]$ et $[DA]$.

![Un quadrilatère $ABCD$ et le quadrilatère $IJKL$ des milieux.](varignon){width=45%}

1) Montrer que $\overrightarrow{IJ}=\tfrac12\overrightarrow{AC}$.

2) Montrer que $\overrightarrow{LK}=\tfrac12\overrightarrow{AC}$.

3) En déduire que $IJKL$ est un parallélogramme.

4) **Cas particulier.** Montrer que si les diagonales $[AC]$ et $[BD]$ ont la même longueur, alors $IJKL$ est un losange.

5) **Vérification.** Dans un repère, $A(0\,;0)$, $B(6\,;2)$, $C(8\,;8)$, $D(2\,;6)$. Calculer les coordonnées de $I$, $J$, $K$, $L$ et vérifier que $\overrightarrow{IJ}=\overrightarrow{LK}$.
:::

::: solution
1) Dans le triangle $ABC$, $I$ et $J$ sont les milieux de $[AB]$ et $[BC]$ : d'après la droite des milieux, $\overrightarrow{IJ}=\tfrac12\overrightarrow{AC}$.

2) Dans le triangle $ADC$, $L$ et $K$ sont les milieux de $[AD]$ et $[DC]$ : $\overrightarrow{LK}=\tfrac12\overrightarrow{AC}$.

3) $\overrightarrow{IJ}=\overrightarrow{LK}$ signifie que $IJKL$ est un parallélogramme.

4) Dans le triangle $BCD$, $\overrightarrow{JK}=\tfrac12\overrightarrow{BD}$, donc $JK=\tfrac12BD$. Par ailleurs $IJ=\tfrac12AC$. Si $AC=BD$, alors $IJ=JK$ : le parallélogramme $IJKL$ a deux côtés consécutifs égaux, c'est un losange.

5) $I(3\,;1)$, $J(7\,;5)$, $K(5\,;7)$, $L(1\,;3)$. Alors $\overrightarrow{IJ}(4\,;4)$ et $\overrightarrow{LK}(4\,;4)$ : ils sont égaux. De plus $\tfrac12\overrightarrow{AC}=\tfrac12(8\,;8)=(4\,;4)$.
:::

::: {.exercice nom="Problème" titre="Le point au deux tiers"}
Soient $A$ et $B$ deux points distincts. On note $M$ le point défini par $\overrightarrow{AM}=\tfrac23\overrightarrow{AB}$ et $N$ le point tel que $\overrightarrow{NA}+2\,\overrightarrow{NB}=\vec 0$.

1) Montrer que $N=M$.

2) **Construction.** Expliquer comment placer ce point à la règle et au compas, ou en partageant $[AB]$ en trois segments égaux.

3) **Calcul.** Dans un repère, $A(-2\,;1)$ et $B(4\,;-3)$. Calculer les coordonnées de ce point.

4) **Sur un axe.** Retrouver le résultat avec les abscisses $a$ et $b$ : à quelle formule du cours correspond-il ?
:::

::: solution
1) $\overrightarrow{NA}+2\,\overrightarrow{NB}=\overrightarrow{NA}+2(\overrightarrow{NA}+\overrightarrow{AB})=3\,\overrightarrow{NA}+2\,\overrightarrow{AB}=\vec 0$. Donc $\overrightarrow{AN}=\tfrac23\overrightarrow{AB}$, c'est-à-dire $N=M$ (le point est unique).

2) On partage $[AB]$ en trois parties égales (par exemple avec le théorème de Thalès) : le point cherché est la deuxième graduation en partant de $A$.

3) $\overrightarrow{AB}(6\,;-4)$ et $\overrightarrow{AM}=\tfrac23\overrightarrow{AB}\left(4\,;-\tfrac83\right)$, donc $M\left(2\,;-\tfrac53\right)$. On retrouve le même résultat avec $\dfrac{A+2B}{3}$ : $\dfrac{-2+8}{3}=2$ et $\dfrac{1-6}{3}=-\dfrac53$.

4) $x_M=a+\tfrac23(b-a)=\dfrac{a+2b}{3}$. C'est la formule du partage $\overline{AM}=\lambda\,\overline{MB}$ avec $\lambda=2$ : $x_M=\dfrac{a+\lambda b}{1+\lambda}$.
:::

::: {.exercice nom="Problème" titre="Dans un repère orthonormé"}
Dans un repère orthonormé, on donne $A(0\,;0)$, $B(4\,;1)$, $C(5\,;5)$ et $D(1\,;4)$.

1) Montrer que $ABCD$ est un parallélogramme.

2) Calculer $AB$ et $AD$. Que peut-on dire de $ABCD$ ?

3) Calculer $AC$ et $BD$. Le quadrilatère $ABCD$ est-il un carré ?

4) Déterminer les coordonnées du centre $O$ de $ABCD$.

5) Soit $K$ le point tel que $\overrightarrow{AK}=\tfrac12\overrightarrow{AB}+\tfrac12\overrightarrow{AC}$. Calculer ses coordonnées et préciser sa position par rapport à $B$ et $C$.
:::

::: solution
1) $\overrightarrow{AB}(4\,;1)$ et $\overrightarrow{DC}(5-1\,;\,5-4)=(4\,;1)$. Donc $\overrightarrow{AB}=\overrightarrow{DC}$ : $ABCD$ est un parallélogramme.

2) $AB=\sqrt{4^2+1^2}=\sqrt{17}$ et $AD=\sqrt{1^2+4^2}=\sqrt{17}$. Deux côtés consécutifs sont égaux : $ABCD$ est un losange.

3) $AC=\sqrt{5^2+5^2}=\sqrt{50}$ et $BD=\sqrt{(-3)^2+3^2}=\sqrt{18}$. Les diagonales sont de longueurs différentes : $ABCD$ n'est pas un rectangle, donc pas un carré.

4) Le centre est le milieu de $[AC]$ : $O\left(\dfrac52\,;\dfrac52\right)$. On retrouve le milieu de $[BD]$ : $\left(\dfrac{4+1}{2}\,;\dfrac{1+4}{2}\right)$.

5) $\overrightarrow{AB}+\overrightarrow{AC}(4+5\,;\,1+5)=(9\,;6)$ donc $\overrightarrow{AK}\left(\tfrac92\,;3\right)$ et $K\left(\tfrac92\,;3\right)$. Comme $\overrightarrow{AB}+\overrightarrow{AC}=2\,\overrightarrow{AK}$, $K$ est le milieu de $[BC]$ : on vérifie $\left(\dfrac{4+5}{2}\,;\dfrac{1+5}{2}\right)=\left(\dfrac92\,;3\right)$.
:::
