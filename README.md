1. J’ai commencé par installer une application React avec TypeScript en utilisant :
   npx create-react-app my-ts-react-app --template typescript

2. Pour le premier composant Greeting :
   - J’ai créé une interface GreetingProps pour typer les props.
   - J’ai déclaré que "name" est de type string.
   - J’ai converti la fonction en React.FC<GreetingProps>.
   - J’ai ajouté les commentaires pour expliquer chaque étape.

3. Pour le composant Counter basé sur une classe :
   - J’ai créé deux interfaces : CounterProps et CounterState.
   - J’ai typé la classe avec Component<CounterProps, CounterState>.
   - J’ai typé la méthode increment en indiquant qu’elle renvoie void.
   - J’ai ajouté un state typé {count: number}.
   - J’ai corrigé la syntaxe du return dans render.
   - J’ai ajouté des commentaires pour documenter exactement ce que j’ai fait.

4. Finalement, j’ai compilé et vérifié que les deux composants fonctionnent correctement dans App.tsx.
