import { Component } from "@/components/ui/radial-intro";

const ITEMS = [
    {
        id: 1,
        name: 'Unreal Engine',
        src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3DuQLif0z1vPVID230IPTtOa4-6sPwmoQhQ&s',
    },
    {
        id: 2,
        name: '3dx Max',
        src: 'https://images.seeklogo.com/logo-png/48/1/3ds-max-logo-png_seeklogo-482396.png',
    },
    {
        id: 3,
        name: 'Nuke',
        src: 'https://upload.wikimedia.org/wikipedia/fr/b/ba/Nuke_prod.gif',
    },
    {
        id: 4,
        name: 'After Effect',
        src: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Adobe_After_Effects_CC_icon.svg',
    },
    {
        id: 5,
        name: 'Zbrush',
        src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDigZ-J9kA6msypmQMhtSWydccFy3MDcYHTw&s',
    },
    {
        id: 6,
        name: 'Substance Painter',
        src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9rEVtG7jlArrANOJUt--6qeS5BEWsyf7g4Q&s',
    },

];

export default function Software() {
    return <Component orbitItems={ITEMS} />;
}
