import React, { useState } from "react";
import { GetQrCodeDetails } from "../Services/qrcodesyncprocessService";
//import axios from "axios";
//import API from "../api";

function Qrcodesyncprocess() {

    const [txtQrCode, setTxtQrCode] = useState('');
    const [qrError, setQrError] = useState('');

    const [qrDetails, setQrDetails] = useState('');

    const [loading, setLoading] = useState(false);

    const formatCustomDate = d => d ? new Date(d).toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    }).replace(",", "") : "-";

    const handleChange = (e) => {
        setTxtQrCode(e.target.value);

        if (qrError) setQrError('');

        // const result = GetQrCodeDetails(setTxtQrCode);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();  // Prevent page reload

        if (txtQrCode.trim() === '') {
            setQrError('Input field cannot be empty.');
            setQrDetails(null);   // ← CLEAR OLD DETAILS
            setLoading(false);
            return;
        }

        let QrCode = txtQrCode.trim().toUpperCase();

        if (QrCode.includes("HTTP")) {
            try {
                const myUrl = new URL(QrCode);
                const params = new URLSearchParams(myUrl.search);

                if (params.has("QRCode")) {
                    QrCode = params.get("QRCode").trim();
                }
                else if (params.has("Q")) {
                    if (params.has("T") && params.has("K")) {
                        QrCode = params.get("Q").trim() + "#" + params.get("T").trim() + "#" + params.get("K").trim();
                    }
                    else if (myUrl.hash) {
                        const hashParams = new URLSearchParams(myUrl.hash.slice(1)); //# remove
                        QrCode = hashParams.get("Q").trim();
                    }
                    else {
                        QrCode = params.get("Q").trim();
                    }
                }
            }
            catch (error) {
                console.error("Invalid URL: ", error);
            }
        }

        setLoading(true);       // ← show loader
        setQrError("");
        setQrDetails(null);


        try {
            const response = await GetQrCodeDetails(QrCode)

            if (response.result === true) {
                setQrDetails(response.data);
                console.log(response.data);
            }
            else {
                setQrError(response.message || "No data found")
                setQrDetails(null);
            }
        }
        catch (error) {
            setQrError("Failed error in API ")
            setQrError(null);
        }



        // Success

        setTxtQrCode('');
        setQrError('');
        setLoading(false);     // ← hide loader
    };


    return (
        <div className="container">
            <div className="row borderGrey">
                <div className="col">

                    <div className="row">
                        <div className="col borderDetails">
                            <span className="">Detail</span>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col">
                            {/* style="color: #000; font-weight: 600; margin-bottom: 5px; display: inline-block;" */}
                            <span className="spanDark">Point Mouse Before Scan QR Code In Red Box</span>
                        </div>
                    </div>
                    <div className="row mb-3">
                        <form onSubmit={handleSubmit} className="col-12">

                            <div className="mb-2 d-flex align-items-start">
                                <input
                                    id="txtQrCodeID"
                                    type="text"
                                    onChange={handleChange}
                                    value={txtQrCode}
                                    className="form-control borderRed me-2"
                                    placeholder="Scan QR Code please focus on this textbox"
                                />
                                <button type="submit" className="btn btn-primary">
                                    Search
                                </button>
                            </div>

                            {qrError && (
                                <p className="text-danger mb-3">
                                    {qrError}
                                </p>
                            )}

                        </form>
                    </div>

                    <div className="row">
                        <div className="col">
                            {
                                loading && (
                                    <div className="text-center my-3">
                                        <div className="spinner-border text-primary" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </div>
                                        <p>Fetching QR details...</p>
                                    </div>
                                )}

                            {
                                !loading && !qrDetails && (
                                    <p className="text-center text-danger fw-bold">No record found</p>
                                )
                            }

                            {
                                qrDetails && (
                                    <table className="table table-bordered">
                                        <tbody>
                                            <tr>
                                                <th>Product Type</th><td>:</td>
                                                <td>{qrDetails?.productType || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>Vendor Id</th><td>:</td>
                                                <td>{qrDetails?.vendorId || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>QCGID</th><td>:</td>
                                                <td>{qrDetails?.qcgid || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>QCGDID</th><td>:</td>
                                                <td>{qrDetails?.qcgdid || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>Created Date</th><td>:</td>
                                                {/* <td>{qrDetails?.createdDate || "-"}</td> */}
                                                {/* <td>{qrDetails?.createdDate ? new Date(qrDetails.createdDate).toLocaleString() : "-"}</td> */}
                                                <td>{formatCustomDate(qrDetails?.createdDate)}</td>
                                            </tr>
                                            <tr>
                                                <th>QRCode</th><td>:</td>
                                                <td>{qrDetails?.qrCodeData || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>User Email</th><td>:</td>
                                                <td>{qrDetails?.userEmailid || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>ItemId</th><td>:</td>
                                                <td>{qrDetails?.itemId || "0"}</td>
                                            </tr>
                                            <tr>
                                                <th>Warehouse</th><td>:</td>
                                                <td>{qrDetails?.warehouse || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>INWarehouse</th><td>:</td>
                                                <td>{qrDetails?.inWarehouse || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>Status</th><td>:</td>
                                                <td>{qrDetails?.status || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>RequestNo</th><td>:</td>
                                                <td>{qrDetails?.requestNo || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>QRCode Count QCGID Wise</th><td>:</td>
                                                <td>{qrDetails?.qrCountData || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>Mapped QRCode Count QRGenerationDet.</th><td>:</td>
                                                <td>{qrDetails?.qrDetailsCount || "-"}</td>
                                            </tr>
                                            <tr>
                                                <th>Mapped QRCode Count GoldmedalQRDet.</th><td>:</td>
                                                <td>{qrDetails?.gmqrCount || "-"}</td>
                                            </tr>
                                        </tbody>
                                    </table>

                                )
                            }

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}

export default Qrcodesyncprocess; 