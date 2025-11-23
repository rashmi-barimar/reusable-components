import Button from "../components/Button";
import { GoBell } from "react-icons/go";

const ButtonPage = () => {
  return (
    <div>
      <Button className="mb-5" primary outline>
        <GoBell />
        Primary
      </Button>
      <Button secondary rounded>
        Secondary
      </Button>
      <Button success>
        <GoBell />
        Success
      </Button>
      <Button warning>Warning</Button>
      <Button danger>Danger</Button>
      <Button outline>Plain</Button>
    </div>
  );
};
export default ButtonPage;
