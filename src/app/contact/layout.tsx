import React, { Children } from "react";

const ContactLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <h1>hello this is contact layout header*****</h1>
      {children}
    </div>
  );
};

export default ContactLayout;
