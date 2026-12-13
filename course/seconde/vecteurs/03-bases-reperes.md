---
chapitre: 3
slug: bases-reperes
titre: "Bases et repères"
---

Avec une base, tout vecteur du plan se décrit par **deux nombres**. Avec un repère, tout point aussi. Les problèmes de géométrie se transforment alors en calculs.

# Base du plan

::: {.definition titre="Base"}
Une *base* du plan est un couple $(\vec i,\vec j)$ de deux vecteurs **non colinéaires**.
:::

::: {.theoreme titre="Décomposition d'un vecteur"}
Si $(\vec i,\vec j)$ est une base, alors pour tout vecteur $\vec u$ il existe un **unique** couple $(x,y)$ de réels tel que
$$\vec u=x\,\vec i+y\,\vec j.$$
Le couple $(x\,;y)$ est le couple de *coordonnées* de $\vec u$ dans cette base. On écrit $\vec u(x\,;y)$ ou $\vec u\begin{pmatrix}x\\y\end{pmatrix}$.
:::

![Dans la base $(\vec i,\vec j)$, le vecteur $\vec u=2\vec i+3\vec j$ a pour coordonnées $(2\,;3)$.](base){width=48%}

::: {.propriete titre="Opérations sur les coordonnées"}
Soient $\vec u(x\,;y)$, $\vec v(x'\,;y')$ et $k$ un réel. Alors :

- $\vec u=\vec v\iff x=x'$ et $y=y'$ ;
- $\vec u+\vec v$ a pour coordonnées $(x+x'\,;\,y+y')$ ;
- $k\,\vec u$ a pour coordonnées $(kx\,;\,ky)$.
:::

::: demonstration
$\vec u+\vec v=(x\vec i+y\vec j)+(x'\vec i+y'\vec j)=(x+x')\,\vec i+(y+y')\,\vec j$ et $k\vec u=k(x\vec i+y\vec j)=kx\,\vec i+ky\,\vec j$. L'unicité de la décomposition conclut.
:::

# Colinéarité en coordonnées

::: {.theoreme titre="Critère de colinéarité"}
Soient $\vec u(x\,;y)$ et $\vec v(x'\,;y')$ dans une base. Ils sont colinéaires si et seulement si
$$xy'-x'y=0.$$
Le nombre $xy'-x'y$ est appelé *déterminant* de $\vec u$ et $\vec v$.
:::

::: demonstration
($\Rightarrow$) Si $\vec v=k\vec u$, alors $x'=kx$ et $y'=ky$, donc $xy'-x'y=kxy-kxy=0$. Le cas $\vec u=k\vec v$ est identique.

($\Leftarrow$) Supposons $xy'-x'y=0$. Si $\vec u=\vec 0$, les vecteurs sont colinéaires. Sinon :

- si $x\neq0$, posons $k=\dfrac{x'}{x}$ : alors $x'=kx$ et $y'=\dfrac{x'y}{x}=ky$, soit $\vec v=k\vec u$ ;
- si $x=0$, alors $y\neq0$ et l'égalité donne $x'y=0$, donc $x'=0$ ; en posant $k=\dfrac{y'}{y}$, on a bien $\vec v=k\vec u$.
:::

::: {.interactive component="ColinearityExplorer" fallback="colineaires" titre="Explorer la colinéarité"}
Déplace l'extrémité du vecteur $\vec v$ : le déterminant s'annule exactement lorsque $\vec v$ est colinéaire à $\vec u$.
:::

::: {.exemple titre="Test de colinéarité"}
$\vec u(2\,;-3)$ et $\vec v(-6\,;9)$ : $2\times 9-(-6)\times(-3)=18-18=0$. Ils sont colinéaires, et en effet $\vec v=-3\,\vec u$.
:::

# Repères du plan

::: {.definition titre="Repère cartésien"}
Un *repère* du plan est un triplet $(O\,;\vec i,\vec j)$ formé d'un point $O$ (l'*origine*) et d'une base $(\vec i,\vec j)$. Les coordonnées d'un point $M$ sont celles du vecteur $\overrightarrow{OM}$ : $M(x\,;y)$ signifie $\overrightarrow{OM}=x\vec i+y\vec j$. Le réel $x$ est l'*abscisse* et $y$ l'*ordonnée*.

Le repère est *orthonormé* lorsque $\vec i$ et $\vec j$ sont orthogonaux et de norme $1$.
:::

::: {.theoreme titre="Coordonnées d'un vecteur et d'un milieu"}
Soient $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ dans un repère quelconque.

- $\overrightarrow{AB}$ a pour coordonnées $(x_B-x_A\,;\,y_B-y_A)$ ;
- le milieu $I$ de $[AB]$ a pour coordonnées $\left(\dfrac{x_A+x_B}{2}\,;\,\dfrac{y_A+y_B}{2}\right)$ ;
- $ABCD$ est un parallélogramme $\iff\overrightarrow{AB}=\overrightarrow{DC}$.
:::

![Dans un repère, avec $A(1\,;1)$ et $B(5\,;4)$, on obtient $\overrightarrow{AB}(4\,;3)$.](repere){width=58%}

::: demonstration
D'après Chasles, $\overrightarrow{AB}=\overrightarrow{AO}+\overrightarrow{OB}=\overrightarrow{OB}-\overrightarrow{OA}$, ce qui donne les coordonnées de $\overrightarrow{AB}$. Pour le milieu, la propriété du milieu avec $M=O$ donne $\overrightarrow{OA}+\overrightarrow{OB}=2\,\overrightarrow{OI}$, donc $\overrightarrow{OI}=\tfrac12\left(\overrightarrow{OA}+\overrightarrow{OB}\right)$.
:::

::: {.exemple titre="Alignement"}
$A(1\,;2)$, $B(3\,;-1)$, $C(-1\,;5)$. On a $\overrightarrow{AB}(2\,;-3)$ et $\overrightarrow{AC}(-2\,;3)$ ; le déterminant vaut $2\times3-(-2)\times(-3)=6-6=0$. Donc $A$, $B$, $C$ sont alignés (et $A$ est même le milieu de $[BC]$).
:::

# Norme et distance en repère orthonormé

::: {.theoreme titre="Norme et distance"}
Dans un repère **orthonormé**, si $\vec u(x\,;y)$, $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ :
$$\|\vec u\|=\sqrt{x^2+y^2}\qquad\text{et}\qquad AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}.$$
:::

![Le théorème de Pythagore donne $AB^2=4^2+3^2=25$.](distance){width=45%}

::: attention
Ces formules ne sont valables que dans un repère **orthonormé**. Dans un repère quelconque, elles sont fausses.
:::

::: methode
**Déterminer la nature d'un triangle.** On calcule les trois longueurs (ou leurs carrés) : deux longueurs égales donnent un triangle isocèle ; si le carré de la plus grande est égal à la somme des carrés des deux autres, le triangle est rectangle (réciproque du théorème de Pythagore).
:::

::: {.exemple titre="Triangle isocèle"}
$A(-1\,;0)$, $B(3\,;2)$, $C(1\,;-2)$ dans un repère orthonormé. $AB^2=4^2+2^2=20$, $AC^2=2^2+(-2)^2=8$, $BC^2=(-2)^2+(-4)^2=20$. Donc $AB=BC$ : le triangle est isocèle en $B$. Il n'est pas rectangle : $20+8=28\neq 20$ et $20+20=40\neq 8$.
:::

::: retenir
- Un vecteur se décompose de façon unique : $\vec u=x\vec i+y\vec j$.
- $\overrightarrow{AB}(x_B-x_A\,;y_B-y_A)$ ; milieu $\left(\frac{x_A+x_B}{2}\,;\frac{y_A+y_B}{2}\right)$.
- Colinéaires $\iff xy'-x'y=0$.
- Repère **orthonormé** : $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.
:::

# Exercices

::: {.exercice titre="Calculs de coordonnées"}
On donne $\vec u(3\,;-2)$ et $\vec v(-1\,;4)$. Calculer les coordonnées de $\vec u+\vec v$ et de $2\vec u-3\vec v$.
:::

::: solution
$\vec u+\vec v(3-1\,;\,-2+4)=(2\,;2)$.

$2\vec u-3\vec v\,(6+3\,;\,-4-12)=(9\,;-16)$.
:::

::: {.exercice titre="Colinéarité et paramètre"}
Pour quelles valeurs du réel $m$ les vecteurs $\vec u(m\,;3)$ et $\vec v(4\,;m+1)$ sont-ils colinéaires ?
:::

::: solution
Le déterminant est $m(m+1)-3\times 4=m^2+m-12=(m+4)(m-3)$. Il est nul pour $m=-4$ ou $m=3$.

Vérification : pour $m=3$, $\vec u(3\,;3)$ et $\vec v(4\,;4)$ ; pour $m=-4$, $\vec u(-4\,;3)$ et $\vec v(4\,;-3)$. Dans les deux cas les vecteurs sont colinéaires.
:::

::: {.exercice titre="Quatrième sommet"}
On donne $A(-2\,;1)$, $B(1\,;4)$ et $C(4\,;2)$. Déterminer les coordonnées du point $D$ tel que $ABCD$ soit un parallélogramme, puis celles de son centre.
:::

::: solution
$ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB}=\overrightarrow{DC}$. On a $\overrightarrow{AB}(3\,;3)$ et $\overrightarrow{DC}(4-x_D\,;\,2-y_D)$, donc $x_D=1$ et $y_D=-1$ : $D(1\,;-1)$.

Le centre est le milieu de $[AC]$ : $\left(\dfrac{-2+4}{2}\,;\,\dfrac{1+2}{2}\right)=\left(1\,;\dfrac32\right)$. On retrouve le même point avec le milieu de $[BD]$.
:::

::: {.exercice titre="Points alignés"}
Les points $A(1\,;-1)$, $B(3\,;3)$ et $C(-2\,;-7)$ sont-ils alignés ?
:::

::: solution
$\overrightarrow{AB}(2\,;4)$ et $\overrightarrow{AC}(-3\,;-6)$. Le déterminant vaut $2\times(-6)-(-3)\times 4=-12+12=0$ : les vecteurs sont colinéaires, donc $A$, $B$, $C$ sont alignés.
:::

::: {.exercice titre="Nature d'un triangle"}
Dans un repère orthonormé, on donne $A(-1\,;2)$, $B(2\,;6)$ et $C(6\,;3)$. Montrer que $ABC$ est un triangle rectangle isocèle.
:::

::: solution
$AB^2=3^2+4^2=25$ ; $BC^2=4^2+(-3)^2=25$ ; $AC^2=7^2+1^2=50$.

$AB=BC$ : le triangle est isocèle en $B$. De plus $AB^2+BC^2=50=AC^2$ : d'après la réciproque du théorème de Pythagore, il est rectangle en $B$.
:::

::: {.exercice titre="Centre de gravité"}
Dans un repère, $A(2\,;-1)$, $B(-4\,;3)$, $C(0\,;5)$. Soit $I$ le milieu de $[BC]$ et $G$ le point tel que $\overrightarrow{AG}=\tfrac23\overrightarrow{AI}$. Calculer les coordonnées de $I$ et de $G$.
:::

::: solution
$I\left(\dfrac{-4+0}{2}\,;\dfrac{3+5}{2}\right)=(-2\,;4)$. Alors $\overrightarrow{AI}(-4\,;5)$ et $\overrightarrow{AG}\left(-\dfrac83\,;\dfrac{10}{3}\right)$.

Donc $x_G=2-\dfrac83=-\dfrac23$ et $y_G=-1+\dfrac{10}{3}=\dfrac73$ : $G\left(-\dfrac23\,;\dfrac73\right)$.

On vérifie que $G$ est la moyenne des coordonnées des sommets : $\dfrac{2-4+0}{3}=-\dfrac23$ et $\dfrac{-1+3+5}{3}=\dfrac73$.
:::
