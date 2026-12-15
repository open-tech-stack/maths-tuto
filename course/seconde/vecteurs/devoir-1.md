---
type: devoir
slug: devoir-vecteurs-1
titre: "Devoir : vecteurs et points du plan"
soustitre: "Durée : 2 heures — calculatrice autorisée — barème sur 20"
---

::: {.exercice titre="Le cours (4 points)"}
1) Énoncer la relation de Chasles. *(1 point)*

2) Donner la définition de deux vecteurs colinéaires. *(1 point)*

3) Soient $A$ et $B$ deux points et $I$ le milieu de $[AB]$. Montrer que, pour tout point $M$, $\overrightarrow{MA}+\overrightarrow{MB}=2\,\overrightarrow{MI}$. *(2 points)*
:::

::: solution
1) Pour tous points $A$, $B$, $C$ : $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$. *(1 pt)*

2) Deux vecteurs $\vec u$ et $\vec v$ sont colinéaires s'ils ont la même direction ; si $\vec u\neq\vec0$, cela signifie qu'il existe un réel $k$ tel que $\vec v=k\vec u$. *(1 pt)*

3) D'après Chasles, $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}$ *(1 pt)*. Donc $\overrightarrow{MA}+\overrightarrow{MB}=2\,\overrightarrow{MI}+\overrightarrow{IA}+\overrightarrow{IB}=2\,\overrightarrow{MI}$ car $I$ est le milieu de $[AB]$ : $\overrightarrow{IA}+\overrightarrow{IB}=\vec0$. *(1 pt)*
:::

::: {.exercice titre="Parallélogramme (5 points)"}
Soit $ABCD$ un parallélogramme. On note $F$ le symétrique de $A$ par rapport à $B$ et $G$ le symétrique de $A$ par rapport à $D$.

1) Exprimer $\overrightarrow{AF}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AG}$ en fonction de $\overrightarrow{AD}$. *(1 point)*

2) Montrer que $\overrightarrow{AF}+\overrightarrow{AG}=2\,\overrightarrow{AC}$. *(2 points)*

3) En déduire que $C$ est le milieu de $[FG]$. *(2 points)*
:::

::: solution
1) $B$ est le milieu de $[AF]$ donc $\overrightarrow{AF}=2\,\overrightarrow{AB}$ ; de même $\overrightarrow{AG}=2\,\overrightarrow{AD}$. *(1 pt)*

2) $\overrightarrow{AF}+\overrightarrow{AG}=2\,\overrightarrow{AB}+2\,\overrightarrow{AD}=2\left(\overrightarrow{AB}+\overrightarrow{AD}\right)$ *(1 pt)*. Or $ABCD$ est un parallélogramme : $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$. Donc $\overrightarrow{AF}+\overrightarrow{AG}=2\,\overrightarrow{AC}$. *(1 pt)*

3) Soit $M$ le milieu de $[FG]$. D'après la propriété du milieu (avec le point $A$), $\overrightarrow{AF}+\overrightarrow{AG}=2\,\overrightarrow{AM}$ *(1 pt)*. Donc $2\,\overrightarrow{AM}=2\,\overrightarrow{AC}$, soit $\overrightarrow{AM}=\overrightarrow{AC}$ et $M=C$ : $C$ est le milieu de $[FG]$. *(1 pt)*
:::

::: {.exercice titre="Repère orthonormé (5 points)"}
Dans un repère orthonormé, on donne $A(-1\,;1)$, $B(3\,;2)$ et $C(0\,;-3)$.

1) Calculer les coordonnées de $\overrightarrow{AB}$ et de $\overrightarrow{AC}$. *(1 point)*

2) Calculer les longueurs $AB$, $AC$ et $BC$. *(1,5 point)*

3) En déduire la nature du triangle $ABC$. *(1 point)*

4) Déterminer les coordonnées du point $D$ tel que $ABDC$ soit un parallélogramme, puis préciser la nature de $ABDC$. *(1,5 point)*
:::

::: solution
1) $\overrightarrow{AB}(4\,;1)$ et $\overrightarrow{AC}(1\,;-4)$. *(1 pt)*

2) $AB=\sqrt{16+1}=\sqrt{17}$, $AC=\sqrt{1+16}=\sqrt{17}$ et $BC=\sqrt{(-3)^2+(-5)^2}=\sqrt{34}$. *(1,5 pt)*

3) $AB=AC$ : le triangle est isocèle en $A$. De plus $AB^2+AC^2=17+17=34=BC^2$ : d'après la réciproque du théorème de Pythagore, il est rectangle en $A$. Le triangle $ABC$ est donc **rectangle isocèle en $A$**. *(1 pt)*

4) $ABDC$ est un parallélogramme si et seulement si $\overrightarrow{AB}=\overrightarrow{CD}$ : $(4\,;1)=(x_D-0\,;\,y_D+3)$, d'où $D(4\,;-2)$ *(1 pt)*. Le parallélogramme $ABDC$ a un angle droit en $A$ et deux côtés consécutifs égaux ($AB=AC$) : c'est un **carré**. *(0,5 pt)*
:::

::: {.exercice titre="Colinéarité et partage (6 points)"}
Dans un repère, on donne $A(-2\,;3)$ et $B(4\,;0)$.

1) Calculer les coordonnées de $\overrightarrow{AB}$ et du milieu $I$ de $[AB]$. *(1,5 point)*

2) Déterminer les coordonnées du point $M$ tel que $\overrightarrow{AM}=\tfrac13\overrightarrow{AB}$. *(1 point)*

3) Soit $C(1\,;m)$ où $m$ est un réel. Déterminer $m$ pour que $A$, $B$, $C$ soient alignés. Que remarque-t-on ? *(2,5 points)*

4) Sur un axe, on donne $A'(-1)$ et $B'(5)$. Déterminer l'abscisse du point $N$ tel que $\overline{NA'}=2\,\overline{NB'}$. *(1 point)*
:::

::: solution
1) $\overrightarrow{AB}(6\,;-3)$ et $I\left(\dfrac{-2+4}{2}\,;\dfrac{3+0}{2}\right)=\left(1\,;\dfrac32\right)$. *(1,5 pt)*

2) $\overrightarrow{AM}=\tfrac13(6\,;-3)=(2\,;-1)$, donc $M(-2+2\,;\,3-1)=(0\,;2)$. *(1 pt)*

3) $\overrightarrow{AC}(3\,;m-3)$. $A$, $B$, $C$ sont alignés si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires *(0,5 pt)*, c'est-à-dire $6(m-3)-3\times(-3)=0$ *(1 pt)*, soit $6m-9=0$ et $m=\dfrac32$ *(0,5 pt)*. On remarque que $C\left(1\,;\dfrac32\right)=I$ : $C$ est le milieu de $[AB]$. *(0,5 pt)*

4) $-1-x=2(5-x)$ donne $-1-x=10-2x$, soit $x=11$. *(1 pt)* Vérification : $\overline{NA'}=-1-11=-12$ et $\overline{NB'}=5-11=-6$, donc $\overline{NA'}=2\,\overline{NB'}$.
:::
