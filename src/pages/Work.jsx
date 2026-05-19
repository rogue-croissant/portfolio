import '../component/Card.css';
import { Window } from "../component/Window";
export const Work = ({ onClose }) => {
    return (
        <Window title="Work" onClose={onClose}>


            <div className="work-introduction">
                <h1>Hallo! this is the work page</h1>
            </div>


        </Window >
    );
};