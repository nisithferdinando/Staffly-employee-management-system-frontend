import React, { useEffect, useState } from "react";
import Dropdown from "../input/Dropdown";
import useEmployee from "../../hook/useEmployee";
import { getKeyValue } from "../keyvalue/keyValueData";
import DateTimePicker from "../input/DateTimePicker";
import Input from "../input/Input";
import Button from "../button/Button";
import Table from "../Table/Table";
import { validateForm } from "../../util/formValidators";
import { validateEmployeeShortLeave } from "../../validations/employeeShortLeaveValidations";

const ShortLeave = () => {
  const now = new Date();

  const twoHoursLater = new Date();

  twoHoursLater.setHours(twoHoursLater.getHours() + 2);
  const [leaveType, setLeaveType] = useState([]);
  const [form, setForm] = useState({
    shortLeaveType: "1",
    leaveDate: new Date(),
    fromTime: now,
    toTime: twoHoursLater,
    remarks: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [minDate, setMinDate] = useState("");
  const [maxDate, setMaxDate] = useState("");

  const employee = useEmployee();

  useEffect(() => {
    (async () => {
      const leaveType = await getKeyValue("short_leave");
      setLeaveType(leaveType);
    })();
  }, []);
  const handleChange = (name, value) => {
    setForm({
      ...form,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };
  const formatDate = (d) => d.toISOString().split("T")[0];

  return (
    <div>
      <div className="flex justify-between mt-8 m-8">
        <div className="bg-white p-12 mt-10 rounded-lg shadow-sm">
          <div className="flex flex-col">
            <h1 className="mt-8 text-blue-950 text-[20px]">
              Employee Short Leave Application
            </h1>
            <div className="flex space-x-8 mt-2">
              <Dropdown
                label="Leave Type"
                placeholder="Leave Type"
                name="shortLeaveType"
                options={leaveType}
                value={form.shortLeaveType}
                onChange={handleChange}
                errorMessage={errors}
                required={true}
              />
              <DateTimePicker
                label="Leave Date"
                required={true}
                showTime={false}
                name="leaveDate"
                value={form.leaveDate}
                onChange={handleChange}
                errorMessage={errors}
                disabled={true}
              />
            </div>
            <div className="flex space-x-8 mt-2">
              <DateTimePicker
                label="From Time"
                required={true}
                showTime={true}
                name="fromTime"
                value={form.fromTime}
                onChange={handleChange}
                errorMessage={errors}
              />
              <DateTimePicker
                label="To Time"
                required={true}
                showTime={true}
                name="toTime"
                value={form.toTime}
                onChange={handleChange}
                errorMessage={errors}
              />
            </div>
            <div className="flex space-x-8 mt-2">
              <Input
                label="Remarks"
                name="remarks"
                value={form.remarks}
                onChange={handleChange}
                errorMessage={errors}
              />
            </div>
            <div className="mt-4">
              <Button label="Submit" />
            </div>
          </div>
        </div>
        <div className="mr-8 mt-10 bg-white p-12 rounded-lg shadow-sm">
          <h1 className="mt-8 mb-8 text-blue-950 text-[20px] text-center">
            Leave Balance
          </h1>
          <div className="px-4">
            <table className="divide-y-2">
              <thead className="bg-slate-200">
                <tr>
                  <th className="px-4 py-2 text-left text-lg font-semibold text-gray-700">
                    Leave Type
                  </th>
                  <th className="px-4 py-2 text-left text-lg font-semibold text-gray-700">
                    Allowed Leave
                  </th>
                  <th className="px-4 py-2 text-left text-lg font-semibold text-gray-700">
                    Used Leave
                  </th>
                  <th className="px-4 py-2 text-left text-lg font-semibold text-gray-700">
                    Remaining Leave
                  </th>
                </tr>
              </thead>
            </table>
          </div>
        </div>
      </div>
      <div className="mt-24 mx-8 bg-white rounded-lg p-8">
        <h1 className="text-gray-700 text-2xl text-center">
          Current Short Leaves
        </h1>
        <Table
          columns={[
            { label: "Leave Type", key: "leaveTypeValue" },
            { label: "Leave Date", key: "leaveDate" },
            { label: "Remarks", key: "remarks" },
            { label: "Leave Status", key: "leaveStatusValue" },
            { label: "Active", key: "activeValue" },
          ]}
        />
      </div>
    </div>
  );
};

export default ShortLeave;
