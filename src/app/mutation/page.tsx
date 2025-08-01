"use client";
import useSWRMutation from "swr/mutation";

async function sendRequest(
  _key: string,
  { arg }: { arg: { username: string } }
) {
  console.log("Sending mutation request with arg:", arg);
}
const MutationPage = () => {
  const { trigger, isMutating } = useSWRMutation("testsave", sendRequest);

  return (
    <button
      disabled={isMutating}
      style={{
        width: "200px",
        height: "50px",
      }}
      onClick={async () => {
        try {
          const result = await trigger({ username: "johndoe" } /* options */);
        } catch (e) {
          // error handling
        }
      }}
    >
      Create User
    </button>
  );
};

export default MutationPage;
