import { Button } from "../components/ui/Button";
import { Heading } from "../components/ui/Heading";
import { Paragraph } from "../components/ui/Paragraph";
import { Link } from "react-router";

export const Home = () => {
  return (
    <div className="flex flex-col justify-between h-screen bg-white">
      {/* Empty top section (to push content down like in screenshot) */}
      <div />

      {/* Bottom content */}
      <div className="px-6 pb-12 flex flex-col gap-6">
        {/* Heading & paragraph */}
        <div className="flex flex-col gap-2">
          <Heading content="Welcome to PopX" />
          <Paragraph content="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-4">
          <Link to="/signup">
            <Button variant="primary" text="Create Account" />
          </Link>
          <Link to="/login">
            <Button variant="secondary" text="Already Registered? Login" />
          </Link>
        </div>
      </div>
    </div>
  );
};
