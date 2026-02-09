import React, { useEffect, useRef, useState } from "react";
import { FaUser, FaEnvelope, FaKey, FaDesktop, FaCode } from "react-icons/fa";
import { MdAccessTime, MdAccessTimeFilled } from "react-icons/md";
import { db } from "../config/firebase";
import { deleteDoc, doc, onSnapshot, updateDoc } from "firebase/firestore";
import {
  PiCaretDoubleLeftDuotone,
  PiCaretDoubleRightDuotone,
} from "react-icons/pi";
import { toast } from "react-toastify";
import { DateTime } from "luxon";
import { FaGlobe } from "react-icons/fa6";
import { BiTrash } from "react-icons/bi";

const DashboardTable = ({
  itemsObj,
  userData,
  showCodeInTable = true,
  showIPInTable = true,
  showAccessInTable = false,
  showNumberCodeInTable,
  showNumberInTable,
  showStatusInTable = false,
  dashboardDB,
}) => {
  const ADMIN_ROLE_CODE = "nahid$adminstrator$dashboard$root";
  const MANAGER_ROLE_CODE = "nahid$manager$dashboard$";

  const allData = itemsObj
    ?.slice()
    ?.sort((a, b) => b?.createdAt - a?.createdAt);

  const role = userData?.role;

  const handleVerify = async (docId) => {
    const verifyCode = prompt("Enter the Verification Code.");
    try {
      const docRef = doc(db, "data", docId);
      await updateDoc(docRef, {
        status: "verify",
        code: verifyCode,
      });
      toast.success("Verification Code Sent.");
    } catch (error) {
      toast.error(error?.message);
    }
  };

  const handleWrongPass = async (docId) => {
    // const verifyCode = prompt('Enter the Verification Code.')
    try {
      const docRef = doc(db, "data", docId);
      await updateDoc(docRef, {
        status: "wrongPass",
      });
      toast.success("Status Wrong Passs.");
    } catch (error) {
      toast.error(error?.message);
    }
  };
  const handleWrongMail = async (docId) => {
    // const verifyCode = prompt('Enter the Verification Code.')
    try {
      const docRef = doc(db, "data", docId);
      await updateDoc(docRef, {
        status: "wrongMail",
      });
      toast.success("Status Wrong Mail.");
    } catch (error) {
      toast.error(error?.message);
    }
  };

  const handleTryAnotherWay = async (docId) => {
    // const verifyCode = prompt('Enter the Verification Code.')
    try {
      const docRef = doc(db, "data", docId);
      await updateDoc(docRef, {
        status: "phoneNumber",
      });
      toast.success("Status Number Verification.");
    } catch (error) {
      toast.error(error?.message);
    }
  };

  const handleSuccess = async (docId) => {
    try {
      const docRef = doc(db, "data", docId);
      await updateDoc(docRef, {
        status: "successful",
      });
      toast.success("Process Completed.");
    } catch (error) {
      toast.error(error?.message);
    }
  };

  const scrollDiv = useRef(null);

  const scrollToRightFunction = () => {
    scrollDiv.current.scrollTo({
      left: scrollDiv?.current?.scrollWidth,
      behavior: "smooth",
    });
  };

  const scrollToLeftFunction = () => {
    scrollDiv.current.scrollTo({
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 w-full lg:px-8 md:px-5 px-3 space-y-5 py-5">
      <div className=" flex justify-center items-center text-3xl sm:text-4xl">
        <div className="  flex justify-center items-center gap-4 cursor-default">
          <PiCaretDoubleLeftDuotone
            className="text-blue-500 cursor-pointer hover:scale-125 transition-all"
            onClick={scrollToLeftFunction}
          />
          <h2 className=" text-slate-600">Scroll</h2>
          <PiCaretDoubleRightDuotone
            className="text-blue-500 cursor-pointer hover:scale-125 transition-all"
            onClick={scrollToRightFunction}
          />
        </div>
      </div>

      <div className="overflow-x-scroll w-full hide-scrollbar " ref={scrollDiv}>
        <table className="w-full text-xs md:text-sm lg:text-lg bg-white shadow-lg rounded-lg mt-5 ">
          <thead>
            <tr className="bg-sky-700 text-white">
              <th className="px-4 py-3 text-left">#</th>
              {role == ADMIN_ROLE_CODE || role == MANAGER_ROLE_CODE ? (
                <th className="px-4 py-3 text-left ">
                  <div className=" flex items-center">
                    <FaUser className="inline mr-1" />
                    Owner
                  </div>
                </th>
              ) : null}
              <th className="px-4 py-3 text-left ">
                <div className=" flex items-center">
                  <FaEnvelope className="inline mr-1" />
                  Email
                </div>
              </th>
              <th className="px-4 py-3 text-left">
                <div className=" flex items-center">
                  <FaKey className="inline mr-1" />
                  Password
                </div>
              </th>
              {showNumberCodeInTable && (
                <th className="px-4 py-3 text-left">
                  <div className=" flex items-center">
                    <FaCode className="inline mr-1" />
                    Num.Code
                  </div>
                </th>
              )}
              {showNumberInTable && (
                <th className="px-4 py-3 text-left">
                  <div className=" flex items-center">
                    <FaCode className="inline mr-1" />
                    Number
                  </div>
                </th>
              )}
              {showCodeInTable && (
                <th className="px-4 py-3 text-left">
                  <div className=" flex items-center">
                    <FaCode className="inline mr-1" />
                    Code
                  </div>
                </th>
              )}

              {showIPInTable && (
                <th className="px-4 py-3 text-left">
                  <div className=" flex items-center">
                    <FaGlobe className="inline mr-1" />
                    IP
                  </div>
                </th>
              )}

              {showAccessInTable && (
                <th className="px-4 py-3 text-left">
                  <div className=" flex items-center">
                    <FaDesktop className="inline mr-1" />
                    Access
                  </div>
                </th>
              )}

              <th className="px-4 py-3 text-left">
                <div className=" flex items-center min-w-40">
                  <MdAccessTimeFilled className="inline mr-1" />
                  Date & Time
                </div>
              </th>
              {showStatusInTable && (
                <th className="px-4 py-3 text-left">
                  <div className=" flex items-center min-w-40">
                    <MdAccessTimeFilled className="inline mr-1" />
                    Status
                  </div>
                </th>
              )}
              <th className="px-4 py-3 text-left">
                <div className=" flex items-center">
                  <BiTrash className="inline mr-1" />
                  Delete
                </div>
              </th>
              <th className="px-4 py-3 text-left">
                <div className=" flex items-center min-w-64">
                  <FaKey className="inline mr-1" />
                  User Agent
                </div>
              </th>
            </tr>
          </thead>
          <tbody className=" text-slate-600">
            {allData &&
              allData?.map((element, index) => (
                <tr
                  key={element?.id}
                  className={`border-t hover:bg-sky-100 ${
                    index % 2 === 0 ? "bg-sky-50" : ""
                  }`}
                >
                  <td className="px-4 py-3 ">{index + 1}</td>
                  {role == ADMIN_ROLE_CODE || role == MANAGER_ROLE_CODE ? (
                    <td className="px-4 py-3 ">{element?.owner}</td>
                  ) : null}
                  <td className="px-4 py-3 ">{element?.email}</td>
                  <td className="px-4 py-3 ">{element?.password}</td>
                  {showNumberCodeInTable && (
                    <td className="px-4 py-3 text-gray-600 ">
                      {element?.numberCode}
                    </td>
                  )}
                  {showNumberInTable && (
                    <td className="px-4 py-3 text-gray-600 ">
                      {element?.phoneNumber}
                    </td>
                  )}
                  {showCodeInTable && (
                    <td className="px-4 py-3 text-gray-600 ">
                      {element?.code}
                    </td>
                  )}
                  {showIPInTable && (
                    <td className="px-4 py-3 text-gray-600 ">{element?.ip}</td>
                  )}
                  {showAccessInTable && (
                    <td className="px-4 py-3 text-gray-600 ">
                      <div className=" text-white flex gap-2 sm:text-lg text-sm ">
                        <div className=" flex flex-col gap-2 ">
                          <button
                            className=" w-20 sm:w-28 h-7 sm:h-9 rounded-md bg-blue-500"
                            onClick={() => handleVerify(element?.id)}
                          >
                            Verify Code
                          </button>
                          <button
                            className=" w-20 sm:w-28 h-7 sm:h-9 rounded-md bg-red-600"
                            onClick={() => handleWrongPass(element?.id)}
                          >
                            Wrong Pass
                          </button>
                        </div>
                        <div className=" flex flex-col gap-2 ">
                          <button
                            className=" w-20 sm:w-28 h-7 sm:h-9 rounded-md bg-orange-600"
                            onClick={() => handleWrongMail(element?.id)}
                          >
                            Wrong Mail
                          </button>
                          <button
                            className=" w-20 sm:w-28 h-7 sm:h-9 rounded-md bg-green-500"
                            onClick={() => handleSuccess(element?.id)}
                          >
                            Successful
                          </button>
                        </div>
                        <div className=" flex flex-col gap-2 ">
                          <button
                            className=" w-20 sm:w-28 h-7 sm:h-9 rounded-md bg-stone-600"
                            onClick={() => handleTryAnotherWay(element?.id)}
                          >
                            Try Another
                          </button>
                        </div>
                      </div>
                    </td>
                  )}
                  <td className="px-4 py-3 ">
                    {element?.createdAt ? (
                      <div className=" flex flex-col gap-2 text-base font-semibold text-slate-600">
                        <div>
                          {DateTime.fromMillis(element?.createdAt)
                            .setZone("Asia/Dhaka")
                            .toFormat("HH:mm:ss")}
                        </div>
                        <div>
                          {DateTime.fromMillis(element?.createdAt)
                            .setZone("Asia/Dhaka")
                            .toFormat("dd-MM-yyyy")}
                        </div>
                      </div>
                    ) : null}{" "}
                  </td>
                  {showStatusInTable && (
                    <td className="px-4 py-3 ">
                      {element?.status === "verify" && (
                        <span className="px-2 py-2 rounded-full bg-blue-100 text-blue-800 text-base font-semibold">
                          Verify
                        </span>
                      )}
                      {element?.status === "wrongPass" && (
                        <span className="px-2 py-2 rounded-full bg-red-100 text-red-800 text-base font-semibold">
                          Wrong Pass
                        </span>
                      )}
                      {element?.status === "phoneNumber" && (
                        <span className="px-2 py-2 rounded-full bg-yellow-100 text-yellow-800 text-base font-semibold">
                          Phone Number
                        </span>
                      )}
                      {element?.status === "successful" && (
                        <span className="px-2 py-2 rounded-full bg-green-100 text-green-800 text-base font-semibold">
                          Successful
                        </span>
                      )}
                    </td>
                  )}
                  <td className="px-4 py-3 ">
                    <button
                      className=" px-3 py-2 rounded-md bg-red-600 text-white font-semibold"
                      onClick={async () => {
                        const confirmDelete = confirm(
                          "Are you sure you want to delete this item?",
                        );
                        if (confirmDelete) {
                          try {
                            const docRef = doc(db, dashboardDB, element?.id);
                            await deleteDoc(docRef);
                            toast.success("Item Deleted.");
                          } catch (error) {
                            toast.error(error?.message);
                          }
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                  <td className="px-8 py-3 text-xs bg-green-200/30 ">
                    {element?.userAgent}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardTable;
