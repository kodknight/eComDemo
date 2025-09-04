import { Table } from "../../components/Table";
import { Select } from "../../components/Select";
import { Password } from "../../components/Password";
import { useEffect, useState } from "react";
import { default as usersApi } from "../../client/users";
import { useDispatch, useSelector } from "react-redux";
import { Skeleton } from "../../components/Skeleton";
import { TableRow } from "../../components/Table/Table";
import { RequestStatus } from "../../utils/requestEnum";
import { clearUsersData } from "../../reducers/usersReducer";
import Toast, { ToastTypes } from "../../components/Toast/Toast";
import { useTranslation } from "react-i18next";

export const UsersList = () => {
  const [fetchProps, setFetchProps] = useState({ page: 0, limit: 2 });
  const usersDispatch = useDispatch();
  const { t } = useTranslation();
  const {
    data: users,
    status,
    fetchingDisabled,
    error,
  } = useSelector((state) => state.users.fetch);

  const {
    data: roles,
    status: rolesStatus,
    error: rolesError,
  } = useSelector((state) => state.users.roles);

  const {
    data: roleData,
    status: roleStatus,
    message: roleMessage,

    error: roleError,
  } = useSelector((state) => state.users.role);

  const {
    data: passwordData,
    status: passwordStatus,
    message: passwordMessage,
    error: passwordError,
  } = useSelector((state) => state.users.password);

  const fetchUsers = () => {
    usersDispatch(
      usersApi.fetch({ page: fetchProps.page + 1, limit: fetchProps.limit })
    );
    setFetchProps({ ...fetchProps, page: fetchProps.page + 1 });
  };
  const onPasswordChange = (userId, newPassword) =>
    usersDispatch(usersApi.updatePassword({ userId, newPassword }));

  const onRoleChange = (userId, newRole) => {
    usersDispatch(usersApi.updateRole({ userId, newRole }));
  };
  useEffect(() => {
    usersDispatch(clearUsersData());

    fetchUsers();
    if (!roles) usersDispatch(usersApi.getRoles());
  }, []);

  useEffect(() => {
    if (error) throw Error(error);
  }, [error]);
  return (
    <>
      <Table
        onLoadMore={!fetchingDisabled && fetchUsers}
        isEmpty={users?.length === 0}
        headers={["name", "email", "password", "role", "creation time"]}
      >
        {users || status !== RequestStatus.LOADING
          ? users?.map((user, userIndex) => (
              <TableRow
                data-id={user.id}
                key={userIndex}
                rowData={[
                  <span>{user.name}</span>,
                  <span>{user.email}</span>,
                  <Password
                    obfuscate={true}
                    onBlur={(value) => onPasswordChange(user.id, value)}
                  />,
                  <Select
                    isLoading={rolesStatus === RequestStatus.LOADING}
                    defaultValue={user.role}
                    groups={[
                      {
                        items: roles?.map((role) => ({
                          name: role,
                          value: role,
                        })),
                      },
                    ]}
                    onChange={(value) => onRoleChange(user.id, value)}
                  />,

                  <span>{new Date(user.created_at).toLocaleString()}</span>,
                ]}
              />
            ))
          : Array.from({ length: 2 }).map((rows, rowIndex) => (
              <tr key={rowIndex}>
                {Array.from({ length: 5 }).map((cols, colIndex) => (
                  <td key={colIndex}>
                    <Skeleton type="square" />
                  </td>
                ))}
              </tr>
            ))}
      </Table>
      {roleStatus === RequestStatus.SUCCEED && (
        <Toast
          title={t("common.success.toast_title")}
          desc={roleMessage}
          type={ToastTypes.INFO}
        />
      )}
      {roleStatus === RequestStatus.FAILED && (
        <Toast
          title={t("common.errors.toast_title")}
          desc={roleError}
          type={ToastTypes.ERROR}
        />
      )}
      {passwordStatus === RequestStatus.SUCCEED && (
        <Toast
          title={t("common.success.toast_title")}
          desc={passwordMessage}
          type={ToastTypes.INFO}
        />
      )}
      {passwordStatus === RequestStatus.FAILED && (
        <Toast
          title={t("common.errors.toast_title")}
          desc={passwordError}
          type={ToastTypes.ERROR}
        />
      )}
    </>
  );
};
