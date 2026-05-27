import UserForm from "./UserForm";
import UsersTable from "./UsersTable";

const Users = () => {
  return (
    <div className="flex flex-col gap-y-4">
      <UserForm />
      <UsersTable />
    </div>
  );
};
export default Users;
