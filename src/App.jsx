import "./App.css";
import Card from "./Card";

function App() {
  return (
    <>


    
      <div className=" flex gap-2">
        <Card
          title="join Now"
          buttonText="By python course hear"
          imageUrl="https://beecrowd.com/wp-content/uploads/2024/04/2022-07-19-Melhores-cursos-de-Python.jpg"
          pairaGraph="hanji"
        />
        <Card
          title="By C++ course hear"
          imageUrl="https://encrypted-tbn0.gstatic.com/imges?q=tbn:ANd9GcSuyA8OoUbWuPykYgqeVKtsFnCZFWQwMq2dLQ&s"
          pairaGraph="Lele"
          buttonText="Kharid le"
        />
        <Card
          title="Black danim"
          buttonText="BY Now"
          imageUrl={"https://img.freepik.com/premium-vector/beautiful-view-rural-path-with-stacked-stone-vidareidi-village-with-pyramid-shape-rock-mounta_926199-3667535.jpg"}
          pairaGraph={"sasta hai lele"}
        />


      </div>
    </>
  );
}

export default App;
