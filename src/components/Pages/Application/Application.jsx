import { use, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ReusableFileUpload from "../../shared/ReusableFileUpload";
import "bootstrap/dist/css/bootstrap.min.css";
import "../Application/Application.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useLocation } from "react-router-dom";
import {
  getApplicantsbyid,
  getMasterOptions,
  getAllStates,
  getAllDistricts,
  SubmitApplication,
  updateApplication,
} from "../../../apis/applicationForm/applicationAPIs";
import { View } from "lucide-react";

export const ApplicationFrom = () => {
  const navigate = useNavigate();
  const [editId, setEditId] = useState(null);
  const [diseaseFiles, setDiseaseFiles] = useState([]);
  const [testFiles, setRegFiles] = useState([]);
  const [medicineFiles, setMedicineFiles] = useState([]);
  const [openPdf, setOpenPdf] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState("");
  const [categories, setCategories] = useState([]);
  const [question10, setQuestion10] = useState(null);
  const [question11, setQuestion11] = useState(null);
  const [question27, setQuestion27] = useState([]);
  const [question28, setQuestion28] = useState([]);
  const [question29, setQuestion29] = useState([]);
  const [question32, setQuestion32] = useState([]);
  const [question34, setQuestion34] = useState([]);
  const [question35, setQuestion35] = useState([]);
  const [question40, setQuestion40] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [previewType, setPreviewType] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const fileTypeToQId = {
    REG: 2, // Registration
    LIC: 3, // License
    GSTN: 6, // GST
    TAN: 7, // TAN
    BOARD: 8, // Board
    DCDR: 36, // DC/DR
    AUDIT: 37, // Audit
  };
  const [uploadedFiles, setUploadedFiles] = useState({
    REG: [],
    LIC: [],
    GSTN: [],
    TAN: [],
    BOARD: [],
    DCDR: [],
    AUDIT: [],
  });

  const {
    register,
    reset,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    shouldUnregister: false,
    defaultValues: {},
  });
  const selectedCategories = watch("category_id") || [];
  console.log("Selected Categories:", selectedCategories);
  const selectedState = watch("state_id");
  const selectedCorrespondenceState = watch("correspondence_state_id");
  const selectedAsaState = watch("state_asa_id");
  const selectedDcState = watch("dc_state");
  const selectedDrState = watch("drc_state_id");


  const location = useLocation();
  const applicationId = location.state?.application_id || null;
  const viewMode = location.state?.viewMode || false;


  const isEditMode = applicationId !== null;


  useEffect(() => {
    if (applicationId) {
      loadApplicant(applicationId);
    } else {
      reset({});
    }
  }, [applicationId]);
  const loadApplicant = async (id) => {
    try {
      const res = await getApplicantsbyid(id);

      console.log("Full API Response:", res);

      const apiData = res?.data || res;

      const application = apiData.application || {};

      // const infra = apiData.infra?.[0] || {};
      const infra = Array.isArray(apiData.infra)
        ? apiData.infra[0] ?? {}
        : apiData.infra ?? {};



      const questionControls = apiData.questionControls || [];

      const attachments = apiData.attachments || [];

      const contacts = apiData.contacts || [];

      const kmpContact = contacts.find(c => c.contact_type_id === 33);
      const cisoContact = contacts.find(c => c.contact_type_id === 34);
      const mpocContact = contacts.find(c => c.contact_type_id === 35);
      const tpocContact = contacts.find(c => c.contact_type_id === 36);
      const grievanceContact = contacts.find(c => c.contact_type_id === 37);
      const grievanceOfficerContact = contacts.find(c => c.contact_type_id === 38);

      const mappedData = {


        application_no: application.application_no || "",

        applicant_name: application.applicant_name || "",

        license_no: application.license_no || "",

        registered_office_address: application.registered_office_address || "",

        state_id: application.state_id ? String(application.state_id) : "",

        dist_id: application.dist_id ? String(application.dist_id) : "",

        pincode: application.pincode ? String(application.pincode) : "",

        gst_registration_no: application.gst_registration_no || "",



        correspondence_address: application.correspondence_address || "",

        correspondence_state_id: application.correspondence_state_id
          ? String(application.correspondence_state_id)
          : "",

        correspondence_dist_id: application.correspondence_dist_id
          ? String(application.correspondence_dist_id)
          : "",

        correspondence_pincode: application.correspondence_pincode
          ? String(application.correspondence_pincode)
          : "",

        tan_account_number: application.tan_account_number || "",



        category_id: application.category_id
          ? [String(application.category_id)]
          : [],



        // KMP 
        kmp_name: kmpContact?.contact_name || "",
        kmp_designation: kmpContact?.designation || "",
        kmp_email: kmpContact?.email_id || "",
        kmp_mobile: kmpContact?.mobile_no ? String(kmpContact.mobile_no) : "",

        // CISO
        ciso_name: cisoContact?.contact_name || "",
        ciso_designation: cisoContact?.designation || "",
        ciso_email: cisoContact?.email_id || "",
        ciso_mobile: cisoContact?.mobile_no ? String(cisoContact.mobile_no) : "",

        // MPOC
        mpoc_name: mpocContact?.contact_name || "",
        mpoc_designation: mpocContact?.designation || "",
        mpoc_email: mpocContact?.email_id || "",
        mpoc_mobile: mpocContact?.mobile_no ? String(mpocContact.mobile_no) : "",

        // TPOC
        tpoc_name: tpocContact?.contact_name || "",
        tpoc_designation: tpocContact?.designation || "",
        tpoc_email: tpocContact?.email_id || "",
        tpoc_mobile: tpocContact?.mobile_no ? String(tpocContact.mobile_no) : "",

        // Grievance Redressal
        grievance_website: grievanceContact?.website_url || "",
        grievance_redressal_email: grievanceContact?.email_id || "",
        grievance_redressal_helpdesk_no: grievanceContact?.helpdesk_no ? String(grievanceContact.helpdesk_no) : "",

        // Grievance Officer
        grievance_officer_name: grievanceOfficerContact?.contact_name || "",
        grievance_officer_mobile: grievanceOfficerContact?.mobile_no ? String(grievanceOfficerContact.mobile_no) : "",
        grievance_officer_email: grievanceOfficerContact?.email_id || "",

        site_address: infra.site_address || "",

        state_asa_id: infra.state_id ? String(infra.state_id) : "",

        district_asa_id: infra.district_id ? String(infra.district_id) : "",



        dc_name: infra.dc_poc_name || "",

        dc_email: infra.dc_email_id || "",

        dc_mobile: infra.dc_mobile_no ? String(infra.dc_mobile_no) : "",

        dc_address: infra.dc_address || "",

        dc_state: infra.dc_state_id ? String(infra.dc_state_id) : "",

        dc_district_id: infra.dc_district_id
          ? String(infra.dc_district_id)
          : "",

        dc_country: infra.dc_country_id ? String(infra.dc_country_id) : "",



        dr_name: infra.drc_poc_name || "",

        dr_email: infra.drc_email_id || "",

        dr_mobile: infra.drc_mobile_no ? String(infra.drc_mobile_no) : "",

        dr_address: infra.drc_address || "",

        drc_state_id: infra.drc_state_id ? String(infra.drc_state_id) : "",

        drc_district_id: infra.drc_district_id
          ? String(infra.drc_district_id)
          : "",

        dr_country: infra.drc_country_id ? String(infra.drc_country_id) : "",

        name_of_router_make_and_model_to_be_deployed:
          infra.name_of_router_make_and_model_to_be_deployed || "",

        leaseLinePlanned:
          questionControls
            .find((q) => q.q_id === 27)
            ?.options_selected.map((x) => String(x.control_id)) || [],

        connectivitySupported:
          questionControls
            .find((q) => q.q_id === 28)
            ?.options_selected.map((x) => String(x.control_id)) || [],

        leaseLineProvider:
          questionControls
            .find((q) => q.q_id === 29)
            ?.options_selected.map((x) => String(x.control_id)) || [],

        confirmation:
          questionControls
            .find((q) => q.q_id === 40)
            ?.options_selected.map((x) => String(x.control_id)) || [],

        geographies_catered:
          questionControls
            .find((q) => q.q_id === 34)
            ?.options_selected.map((x) => String(x.control_id)) || [],

        aua_kua_supported:
          questionControls
            .find((q) => q.q_id === 35)
            ?.options_selected.map((x) => String(x.control_id)) || []
      };
      console.log("Mapped Data:", mappedData);
      reset(mappedData);

      const REGFiles = attachments
        .filter((x) => x.q_id === 2)
        .map((x) => ({ path: x.path }));

      const LICFiles = attachments
        .filter((x) => x.q_id === 3)
        .map((x) => ({ path: x.path }));

      const GSTNFiles = attachments
        .filter((x) => x.q_id === 6)
        .map((x) => ({ path: x.path }));

      const TANFiles = attachments
        .filter((x) => x.q_id === 7)
        .map((x) => ({ path: x.path }));

      const BOARDFiles = attachments
        .filter((x) => x.q_id === 8)
        .map((x) => ({ path: x.path }));

      const DCDRFiles = attachments
        .filter((x) => x.q_id === 36)
        .map((x) => ({ path: x.path }));

      const AuditFiles = attachments
        .filter((x) => x.q_id === 37)
        .map((x) => ({ path: x.path }));

      setFilesByType({
        REG: REGFiles,
        LIC: LICFiles,
        GSTN: GSTNFiles,
        TAN: TANFiles,
        BOARD: BOARDFiles,
        DCDR: DCDRFiles,
        AUDIT: AuditFiles,
      });

      console.log("Form Loaded Successfully");
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const catData = await getMasterOptions("9");
        console.log(catData);
        if (catData?.status === "success") {
          setCategories(catData.data.options);
        }
        const q10Data = await getMasterOptions("10");
        if (q10Data?.status === "success") {
          setQuestion10(q10Data.data);
        }

        const q11Data = await getMasterOptions("11");
        if (q11Data?.status === "success") {
          setQuestion11(q11Data.data);
        }

        const q27Data = await getMasterOptions("27");
        if (q27Data?.status === "success") {
          setQuestion27(q27Data.data.options);
        }

        const q28Data = await getMasterOptions("28");
        if (q28Data?.status === "success") {
          setQuestion28(q28Data.data.options);
        }

        const q29Data = await getMasterOptions("29");
        if (q29Data?.status === "success") {
          setQuestion29(q29Data.data.options);
        }

        const q32Data = await getMasterOptions("32");
        if (q32Data?.status === "success") {
          setQuestion32(q32Data.data.options);
        }

        const q34Data = await getMasterOptions("34");
        if (q34Data?.status === "success") {
          setQuestion34(q34Data.data.options);
        }

        const q35Data = await getMasterOptions("35");
        if (q35Data?.status === "success") {
          setQuestion35(q35Data.data.options);
        }

        const q40Data = await getMasterOptions("40");
        if (q40Data?.status === "success") {
          setQuestion40(q40Data.data.options);
        }
      } catch (error) {
        console.error("Error fetching category controls:", error);
      }
    };

    const loadStates = async () => {
      try {
        const res = await getAllStates();

        if (res?.status === "success") {
          console.log("States fetched successfully:", res.data);
          setStates(res.data);
        }
      } catch (error) {
        console.error("Error fetching states:", error);
        setStates([]);
      }
    };

    const loadDistricts = async () => {
      try {
        const res = await getAllDistricts();

        if (res?.status === "success") {
          console.log("Districts fetched successfully:", res.data);
          setDistricts(res.data);
        }
      } catch (error) {
        console.error("Error fetching districts:", error);
        setDistricts([]);
      }
    };

    fetchData();
    loadStates();
    loadDistricts();
  }, []);

  useEffect(() => {
    setValue("dist_id", "");
  }, [selectedState]);

  useEffect(() => {
    setValue("correspondence_dist_id", "");
  }, [selectedCorrespondenceState]);

  useEffect(() => {
    setValue("district_id", "");
  }, [selectedAsaState]);

  useEffect(() => {
    setValue("dc_district_id", "");
  }, [selectedDcState]);

  useEffect(() => {
    setValue("drc_district_id", "");
  }, [selectedDrState]);

  const isCategory4Selected = selectedCategories?.includes("4");
  const isCategory5Selected = selectedCategories?.includes("5");


  const [filesByType, setFilesByType] = useState({
    REG: [],
    LIC: [],
    GSTN: [],
    TAN: [],
    BOARD: [],
    DCDR: [],
    AUDIT: [],
  });

  const addFiles = (type, newFiles) => {
    setFilesByType((prev) => {
      const currentFiles = prev[type];
      const safeArray = Array.isArray(currentFiles) ? currentFiles : [];
      return {
        ...prev,
        [type]: [...safeArray, ...newFiles],
      };
    });
  };


  const deleteFile = (type, index) => {
    setFilesByType((prev) => {
      const currentFiles = prev[type];
      const safeArray = Array.isArray(currentFiles) ? currentFiles : [];
      return {
        ...prev,
        [type]: safeArray.filter((_, i) => i !== index),
      };
    });
  };


  const viewFile = (type, index) => {
    const fileObj = filesByType[type]?.[index];

    if (!fileObj) {
      alert("File not found!");
      return;
    }

    let url = null;
    let previewType = "other";

    if (fileObj.file instanceof File) {
      url = URL.createObjectURL(fileObj.file);
      if (fileObj.file.type.startsWith("image/")) previewType = "image";
      else if (fileObj.file.type === "application/pdf") previewType = "pdf";
    } else if (fileObj.accessibleUrl) {
      url = fileObj.accessibleUrl;
      if (fileObj.fileType?.startsWith("image/")) previewType = "image";
      else if (fileObj.fileType === "application/pdf") previewType = "pdf";
    }

    if (url) {
      setPreviewUrl(url);
      setPreviewType(previewType);
      setShowPreview(true);
    }
  };

  const closePreview = () => {
    setShowPreview(false);
    if (previewUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setPreviewType(null);
  };


  const handleUploadFiles = async (files) => {
    console.log(
      "handleUploadFiles called for type:",
      files?.[0]?.type,
      "count:",
      files?.length,
    );
    const results = [];
    for (const fileObj of files) {
      console.log("Uploading file:", fileObj.file.name, "type:", fileObj.type);
      const formData = new FormData();
      formData.append("file", fileObj.file);
      formData.append("folder", "supporting documents");
      if (fileObj.type) {
        formData.append("type", fileObj.type);
      }
      try {
        const res = await fetch("http://localhost:5000/asa/files/upload", {
          method: "POST",
          body: formData,
        });
        const result = await res.json();
        if (!res.ok) {
          throw new Error(result.message || "File upload failed");
        }
        const fileInfo = result?.data?.file;
        if (fileInfo) {
          results.push({
            ...fileInfo,
            type: fileObj.type,
            remark: fileObj.remark,
          });
          console.log("Upload response for", fileObj.file.name, ":", fileInfo);
        }
      } catch (error) {
        console.error("File upload error:", error);
        throw error;
      }
    }
    // Store uploaded file metadata in uploadedFiles state
    if (results.length > 0 && files.length > 0) {
      const fileType = files[0].type;
      setUploadedFiles((prev) => {
        const next = {
          ...prev,
          [fileType]: [...(prev[fileType] || []), ...results],
        };
        console.log("uploadedFiles updated for", fileType, next[fileType]);
        return next;
      });
    }
  };

  const [form, setForm] = useState({});
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // const onSubmit = async (data, e) => {
  //   console.log("🔥 FORM SUBMITTED!");
  //   console.log("📊 Data:", data);
  //   console.log("❌ Errors:", errors);
  //   console.log("🎯 Event:", e);
  //   console.log("Final UIDAI Form Data:", data);
  //   console.log("FILES:", filesByType);
  //   try {
  //     const res = await SubmitApplication(data);
  //     // if (res?.success) {

  //     //     showSuccessAlert(res?.message, () => {
  //     //         onResetForm();
  //     //         if (isUpdate) {
  //     //             setIsUpdate(false);
  //     //             navigate(-1);
  //     //         }
  //     //     });
  //     // } else {
  //     //     showError(res?.message || "Failed to save patient");
  //     // }
  //   } catch (error) {
  //     console.log("error:--", error);
  //   }
  // };

  const buildApplication = (data) => ({
    applicant_name: data.applicant_name,
    license_no: data.license_no,
    registered_office_address: data.registered_office_address,
    state_id: Number(data.state_id),
    dist_id: Number(data.dist_id),
    pincode: Number(data.pincode),
    gst_registration_no: data.gst_registration_no,
    correspondence_address: data.correspondence_address,
    correspondence_state_id: Number(data.correspondence_state_id),
    correspondence_dist_id: Number(data.correspondence_dist_id),
    correspondence_pincode: Number(data.correspondence_pincode),
    tan_account_number: data.tan_account_number,
    category_id: Number(data.category_id),
    is_tech_requirement: Number(data.category_id) === 5,
    status_id: 7,
  });

  const buildContacts = (data) => {
    const contacts = [];

    // 33 - KMP
    if (data.kmp_name) {
      contacts.push({
        contact_type_id: 33,
        contact_name: data.kmp_name,
        designation: data.kmp_designation,
        email_id: data.kmp_email,
        mobile_no: Number(data.kmp_mobile),
      });
    }

    // 34 - CISO
    if (data.ciso_name) {
      contacts.push({
        contact_type_id: 34,
        contact_name: data.ciso_name,
        designation: data.ciso_designation,
        email_id: data.ciso_email,
        mobile_no: Number(data.ciso_mobile),
      });
    }

    // 35 - MPOC
    if (data.mpoc_name) {
      contacts.push({
        contact_type_id: 35,
        contact_name: data.mpoc_name,
        designation: data.mpoc_designation,
        email_id: data.mpoc_email,
        mobile_no: Number(data.mpoc_mobile),
      });
    }

    // 36 - TPOC
    if (data.tpoc_name) {
      contacts.push({
        contact_type_id: 36,
        contact_name: data.tpoc_name,
        designation: data.tpoc_designation,
        email_id: data.tpoc_email,
        mobile_no: Number(data.tpoc_mobile),
      });
    }

    // 37 - Grievance Redressal
    if (
      data.grievance_website ||
      data.grievance_redressal_email ||
      data.grievance_redressal_helpdesk_no
    ) {
      contacts.push({
        contact_type_id: 37,
        contact_name: "Grievance Redressal",
        designation: "Grievance Redressal",
        email_id: data.grievance_redressal_email,
        helpdesk_no: Number(data.grievance_redressal_helpdesk_no),
        website_url: data.grievance_website,
      });
    }

    // 38 - Grievance Officer Name
    if (data.grievance_officer_name) {
      contacts.push({
        contact_type_id: 38,
        contact_name: data.grievance_officer_name,
        designation: "Grievance Officer",
        mobile_no: Number(data.grievance_officer_mobile),
        email_id: data.grievance_officer_email,
      });
    }

    return contacts;
  };

  const buildInfra = (data) => ({
    site_address: data.site_address || null,
    state_id: data.state_id ? Number(data.state_id) : null,
    district_id: data.district_id ? Number(data.district_id) : null,

    dc_poc_name: data.dc_name || null,
    dc_email_id: data.dc_email || null,
    dc_mobile_no: data.dc_mobile ? Number(data.dc_mobile) : null,
    dc_address: data.dc_address || null,
    dc_state_id: data.dc_state ? Number(data.dc_state) : null,
    dc_district_id: data.dc_district_id ? Number(data.dc_district_id) : null,
    dc_country_id: data.dc_country ? Number(data.dc_country) : null,

    drc_poc_name: data.dr_name || null,
    drc_email_id: data.dr_email || null,
    drc_mobile_no: data.dr_mobile ? Number(data.dr_mobile) : null,
    drc_address: data.dr_address || null,
    drc_state_id: data.drc_state_id ? Number(data.drc_state_id) : null,
    drc_district_id: data.drc_district_id ? Number(data.drc_district_id) : null,
    drc_country_id: data.dr_country ? Number(data.dr_country) : 5,
    name_of_router_make_and_model_to_be_deployed:
      data.name_of_router_make_and_model_to_be_deployed || null,
  });

  const buildAttachments = (data) => {
    const attachments = [];

    if (data.gst_file_path) {
      attachments.push({
        q_id: 6,
        path: data.gst_file_path,
      });
    }

    if (data.tan_file_path) {
      attachments.push({
        q_id: 7,
        path: data.tan_file_path,
      });
    }

    return attachments;
  };
  const buildAuaKuaInfo = (data) => {
    const auaKuaInfo = {
      dc_dr_certification_details:
        data.dc_dr_certification_details?.trim() || null,

      audit_certificate_details: data.audit_certificate_details?.trim() || null,

      data_privacy_policy: data.data_privacy_policy?.trim() || null,

      fraud_monitoring_capabilities_details:
        data.fraud_monitoring_capabilities_details?.trim() || null,
    };

    // Remove keys with null values
    const cleaned = Object.fromEntries(
      Object.entries(auaKuaInfo).filter(([_, value]) => value !== null),
    );

    // If nothing filled, return null instead of empty object
    return Object.keys(cleaned).length ? cleaned : null;
  };

  const buildQuestionControls = (data) => {
    const controls = [];

    // Q27 - No. of leased lines planned at UIDAI DC
    if (data.leaseLinePlanned && Array.isArray(data.leaseLinePlanned)) {
      data.leaseLinePlanned.forEach((controlId) => {
        controls.push({
          q_id: 27,
          control_id: Number(controlId),
        });
      });
    }

    // Q28 - Connectivity supported
    if (
      data.connectivitySupported &&
      Array.isArray(data.connectivitySupported)
    ) {
      data.connectivitySupported.forEach((controlId) => {
        controls.push({
          q_id: 28,
          control_id: Number(controlId),
        });
      });
    }

    // Q29 - Lease line provider
    if (data.leaseLineProvider && Array.isArray(data.leaseLineProvider)) {
      data.leaseLineProvider.forEach((controlId) => {
        controls.push({
          q_id: 29,
          control_id: Number(controlId),
        });
      });
    }

    // Q34 - Geographies catered
    if (data.geographies_catered && Array.isArray(data.geographies_catered)) {
      data.geographies_catered.forEach((controlId) => {
        controls.push({
          q_id: 34,
          control_id: Number(controlId),
        });
      });
    }

    // Q35 - AUA/KUA supported
    if (data.aua_kua_supported && Array.isArray(data.aua_kua_supported)) {
      data.aua_kua_supported.forEach((controlId) => {
        controls.push({
          q_id: 35,
          control_id: Number(controlId),
        });
      });
    }

    // Q40 - Confirmation
    if (data.confirmation && Array.isArray(data.confirmation)) {
      data.confirmation.forEach((controlId) => {
        controls.push({
          q_id: 40,
          control_id: Number(controlId),
        });
      });
    }

    return controls.length > 0 ? controls : null;
  };

  const buildApplicationPayload = (data) => {
    return {
      application: buildApplication(data),
      contacts: buildContacts(data),
      infra: buildInfra(data),
      attachments: buildAttachments(data),
      questionControls: buildQuestionControls(data),
      auaKuaInfo: buildAuaKuaInfo(data),
    };
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const payload = buildApplicationPayload(data);

      let res;
      let appId;

      if (isEditMode) {
        // UPDATE MODE - Call update API
        console.log("Updating application with ID:", applicationId);
        res = await updateApplication(applicationId, payload);
        console.log("Update response:", res);
        appId = applicationId;

        if (res?.status === "success") {
          alert("Application updated successfully!");
          navigate(-1); // Go back after successful update
        } else {
          throw new Error(res?.message || "Failed to update application");
        }
      } else {
        // CREATE MODE - Call create API
        res = await SubmitApplication(payload);
        console.log("Submit response:", res);
        console.log("uploadedFiles before saving attachments:", uploadedFiles);
        appId = res?.data?.application_id || res?.data?.id;

        if (!appId) {
          throw new Error("No application_id returned from server");
        }
        console.log("Application created with ID:", appId);

        // Save uploaded attachments to database
        const failedSaves = [];
        for (const [fileType, files] of Object.entries(uploadedFiles)) {
          const qId = fileTypeToQId[fileType];
          // If there are no files for this type, skip
          if (!files || files.length === 0) continue;
          for (const fileInfo of files) {
            const attachmentBody = {
              application_id: appId,
              // send q_id explicitly; backend accepts null
              q_id: qId === undefined ? null : qId,
              path: fileInfo.path,
              signedUrl: fileInfo.signedUrl,
            };
            console.log("Saving attachment:", attachmentBody);
            try {
              const attachRes = await fetch(
                "http://localhost:5000/asa/files/save-attachment",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(attachmentBody),
                },
              );
              const attachData = await attachRes.json().catch(() => null);
              console.log(
                "Attachment save response:",
                attachRes.status,
                attachData,
              );
              if (!attachRes.ok) {
                failedSaves.push({
                  fileType,
                  fileInfo,
                  error: attachData?.message || attachRes.statusText,
                });
                console.error(
                  "Attachment save error:",
                  attachData?.message || attachRes.statusText,
                );
              } else {
                console.log("Attachment saved:", attachData?.data || attachData);
              }
            } catch (error) {
              failedSaves.push({ fileType, fileInfo, error: error.message });
              console.error("Error saving attachment:", error);
            }
          }
        }

        if (failedSaves.length > 0) {
          console.warn(
            `${failedSaves.length} attachment(s) failed to save`,
            failedSaves,
          );
          alert(
            `Application submitted (ID: ${appId}), but ${failedSaves.length} attachment(s) failed to save. Check console for details.`,
          );
        } else {
          alert("Application submitted successfully with attachments");
          // Navigate to confirmation page and pass applicationId in state
          navigate("/applicant-dashboard/application-confirmation", {
            state: { applicationId: appId },
          });
        }
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert(isEditMode ? "Failed to update application: " + error.message : "Failed to submit application: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* <h3 className="mb-4 text-center">UIDAI AUA/KUA Application Form</h3> */}

      <div className="card-body">
        <div
          className="d-flex justify-content-center align-items-center"
          style={{
            backgroundColor: "#222d32",
            borderBottom: "11px solid #f5f5f5",
            height: "60px",
            color: "#ffe600",
          }}
        >
          <h5 className="mb-0 fw-bold text-BLACK text-center">
            UIDAI AUA/KUA Application Form
          </h5>
        </div>
      </div>

      {/* ---------------- Applicant Details ---------------- */}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="accordion" id="mainAccordion">
          <div className="accordion-item" id="accordionApplicant">
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingApplicant">
                <button
                  className="accordion-button bg-info text-white"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseApplicant"
                >
                  Details of the Applicant
                </button>
              </h2>
              <div
                id="collapseApplicant"
                className="accordion-collapse collapse show"
                data-bs-parent="#mainAccordion"
              >
                <div className="accordion-body">
                  <div className="row g-3">
                    <div className="col-md-12">
                      <label className="form-label">
                        Name of the Applicant
                      </label>

                      <input
                        type="text"
                        className={`form-control ${viewMode ? "readonly-input" : ""}`}
                        name="applicant_name"
                        {...register("applicant_name", {
                          required: "Applicant name is required",
                        })}
                        readOnly={viewMode}
                        disabled={viewMode}
                      />
                      {errors.applicant_name && (
                        <small className="text-danger">
                          {errors.applicant_name.message}
                        </small>
                      )}
                    </div>
                    {/* Row 2: File Uploads (Registration + License) */}
                    <div className="col-md-6">
                      <div className="upload-card border rounded-3 p-3 bg-light h-100">
                        <label className="form-label fw-semibold mb-2">
                          Registration No <span className="text-danger">*</span>
                        </label>
                        <ReusableFileUpload
                          className="form-control"
                          name="registration_no"
                          {...register("registration_no")}
                          onUpload={handleUploadFiles}
                          files={filesByType.REG}
                          onAddFile={(files) => addFiles("REG", files)}
                          onViewFile={(index) => viewFile("REG", index)}
                          onDeleteFile={(index) => deleteFile("REG", index)}
                          accept=".pdf,.jpg,.png"
                          multiple
                          emptyText="No registration files added"
                          type="REG"
                          viewMode={viewMode}
                          documentValue={filesByType.REG[0]?.path || filesByType.REG[0]?.file_path || ""}
                        // documentValue={watch("registration_no")}

                        />
                        {errors.registration_no && (
                          <small className="text-danger">
                            {errors.registration_no.message}
                          </small>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="upload-card border rounded-3 p-3 bg-light h-100">
                        <label className="form-label fw-semibold mb-2">
                          License No <span className="text-danger">*</span>
                        </label>
                        <ReusableFileUpload
                          className="form-control"
                          name="license_no"
                          {...register("license_no",
                             {required: "License number is required",}        
                          )}
                          onUpload={handleUploadFiles}
                          files={filesByType.LIC}
                          onAddFile={(files) => addFiles("LIC", files)}
                          onViewFile={(index) => viewFile("LIC", index)}
                          onDeleteFile={(index) => deleteFile("LIC", index)}
                          accept=".pdf,.jpg,.png"
                          multiple
                          emptyText="No license files added"
                          type="LIC"
                          viewMode={viewMode}
                          documentValue={watch("license_no")}
                          // buildApplication={buildApplication}
                          license_no
                        />
                        {errors.license_no && (
                          <small className="text-danger">
                            {errors.license_no.message}
                          </small>
                        )}
                      </div>
                    </div>
                    {/* Row 3: Addresses (Equal Split) */}
                    <div className="col-md-5">
                      <label className="form-label fw-semibold">
                        Registered Office Address
                        <span className="text-danger">*</span>
                      </label>
                      <textarea
                        className="form-control"
                        rows="2"
                        name="registered_office_address"
                        {...register("registered_office_address", {
                          required: "Registered office address is required",
                        })}
                        readOnly={viewMode}
                        disabled={viewMode}
                      />
                      {errors.registered_office_address && (
                        <small className="text-danger">
                          {errors.registered_office_address.message}
                        </small>
                      )}
                    </div>
                    <div className="col-md-2">
                      <label className="form-label">State</label>

                      <select
                        className="form-select"
                        {...register("state_id")}
                        disabled={viewMode}
                      // defaultValue=""
                      >
                        <option value="">Select State</option>

                        {states
                          .filter((state) => state.is_active)
                          .map((state) => (
                            <option key={state.state_id} value={state.state_id}>
                              {state.state_name}
                            </option>
                          ))}
                      </select>
                    </div>
                    <div className="col-md-2">
                      <label className="form-label">District</label>

                      <select
                        className="form-select"
                        {...register("dist_id")}
                        defaultValue=""
                        disabled={viewMode}
                      >
                        <option value="">Select District</option>

                        {districts
                          .filter(
                            (district) =>
                              district.is_active &&
                              district.state_id === Number(selectedState),
                          )
                          .map((district) => (
                            <option
                              key={district.district_id}
                              value={district.district_id}
                            >
                              {district.dist_name}
                            </option>
                          ))}
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label">
                        Pincode <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter 6-digit pincode"
                        {...register("pincode", {
                          required: "Pincode is required",
                          pattern: {
                            value: /^\d{6}$/,
                            message: "Pincode must be exactly 6 digits",
                          },
                        })}
                        readOnly={viewMode}
                        disabled={viewMode}
                      />
                      {errors.pincode && (
                        <small className="text-danger">
                          {errors.pincode.message}
                        </small>
                      )}
                    </div>
                    <div className="col-md-5">
                      <label className="form-label">
                        Correspondence Address
                      </label>
                      <textarea
                        className="form-control"
                        rows="2"
                        name="correspondence_address"
                        {...register("correspondence_address")}
                        readOnly={viewMode}
                        disabled={viewMode}
                      />
                    </div>
                    <div className="col-md-2">
                      <label className="form-label">State</label>

                      <select
                        className="form-select"
                        {...register("correspondence_state_id")}
                        defaultValue=""
                        disabled={viewMode}
                      >
                        <option value="">Select State</option>

                        {states
                          .filter((state) => state.is_active)
                          .map((state) => (
                            <option key={state.state_id} value={state.state_id}>
                              {state.state_name}
                            </option>
                          ))}
                      </select>
                    </div>
                    <div className="col-md-2">
                      <label className="form-label">District</label>

                      <select
                        className="form-select"
                        {...register("correspondence_dist_id")}
                        defaultValue=""
                        disabled={viewMode}
                      >
                        <option value="">Select District</option>

                        {districts
                          .filter(
                            (district) =>
                              district.is_active &&
                              district.state_id ===
                              Number(selectedCorrespondenceState),
                          )
                          .map((district) => (
                            <option
                              key={district.district_id}
                              value={district.district_id}
                            >
                              {district.dist_name}
                            </option>
                          ))}
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label">
                        Pincode <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter 6-digit pincode"
                        {...register("correspondence_pincode", {
                          required: "Pincode is required",
                          pattern: {
                            value: /^\d{6}$/,
                            message: "Pincode must be exactly 6 digits",
                          },
                        })}
                        readOnly={viewMode}
                        disabled={viewMode}
                      />
                      {errors.correspondence_pincode && (
                        <small className="text-danger">
                          {errors.correspondence_pincode.message}
                        </small>
                      )}
                    </div>
                    {/* Row 4: GSTN + TAN (Equal Split) */}
                    <div className="col-md-6">
                      <div className="upload-card border rounded-3 p-3 bg-light h-100">
                        <label className="form-label fw-semibold mb-2">
                          GSTN Registration No{" "}
                          <span className="text-danger">*</span>
                        </label>
                        <ReusableFileUpload
                          className="form-control"
                          name="gst_registration_no"
                          {...register("gst_registration_no")}
                          onUpload={handleUploadFiles}
                          files={filesByType.GSTN}
                          onAddFile={(files) => addFiles("GSTN", files)}
                          onViewFile={(index) => viewFile("GSTN", index)}
                          onDeleteFile={(index) => deleteFile("GSTN", index)}
                          accept=".pdf,.jpg,.png"
                          multiple
                          emptyText="No GSTN files added"
                          type="GSTN"
                          viewMode={viewMode}
                          showDocumentValue={true}
                          license_no={watch("gst_registration_no")}
                        />
                        {errors.gst_registration_no && (
                          <small className="text-danger">
                            {errors.gst_registration_no.message}
                          </small>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="upload-card border rounded-3 p-3 bg-light h-100">
                        <label className="form-label fw-semibold mb-2">
                          Tax Deduction Account Number (TAN){" "}
                          <span className="text-danger">*</span>
                        </label>
                        <ReusableFileUpload
                          className="form-control"
                          name="tan_account_number"
                          {...register("tan_account_number")}
                          files={filesByType.TAN}
                          onUpload={handleUploadFiles}
                          onAddFile={(files) => addFiles("TAN", files)}
                          onViewFile={(index) => viewFile("TAN", index)}
                          onDeleteFile={(index) => deleteFile("TAN", index)}
                          accept=".pdf,.jpg,.png"
                          multiple
                          emptyText="No TAN files added"
                          type="TAN"
                          viewMode={viewMode}
                        />
                        {errors.tan_account_number && (
                          <small className="text-danger">
                            {errors.tan_account_number.message}
                          </small>
                        )}
                      </div>
                    </div>
                    {/* Row 5: Board Resolution (Full Width) */}
                    <div className="col-12">
                      <div className="upload-card border rounded-3 p-3 bg-light">
                        <label className="form-label fw-semibold mt-3 mt-lg-4">
                          Board Resolution/Minutes{" "}
                          <span className="text-danger">*</span>
                        </label>
                        <ReusableFileUpload
                          className="form-control"
                          name="board_resolution"
                          {...register("board_resolution")}
                          files={filesByType.Board}
                          onUpload={handleUploadFiles}
                          onAddFile={(files) => addFiles("BOARD", files)}
                          onViewFile={(index) => viewFile("BOARD", index)}
                          onDeleteFile={(index) => deleteFile("BOARD", index)}
                          accept=".pdf,.jpg,.png"
                          multiple
                          emptyText="No board resolution files added"
                          type="BOARD"
                          viewMode={viewMode}
                        />
                      </div>
                    </div>
                    {categories.length > 0 && (
                      <div className="col-12 mt-3">
                        <label className="form-label fw-semibold">
                          Category of the Applicant (Tick the applicable box)
                        </label>

                        <div className="row">
                          {categories.map((option, index) => (
                            <div
                              key={index}
                              className="col-12 col-md-6 col-lg-4 mb-2 gap-2"
                            >
                              <div className="d-flex align-items-start">
                                <input
                                  className="form-check-input mt-1"
                                  type="checkbox"
                                  value={option.control_id}
                                  id={`category_${index}`}
                                  {...register("category_id")}
                                  disabled={viewMode}
                                />
                                <label
                                  className="form-check-label bg-light gap-2 p-2 rounded mb-0"
                                  htmlFor={`category_${index}`}
                                >
                                  {option.control_description}
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {isCategory4Selected && question10 && (
                      <div className="col-12 mt-4">
                        <label className="form-label fw-semibold">
                          {question10.q_desc}
                        </label>

                        <div className="row">
                          {question10.options.map((option, index) => (
                            <div key={index} className="col-12 mb-2">
                              <div className="d-flex align-items-start">
                                <input
                                  type="checkbox"
                                  className="form-check-input mt-1 me-2"
                                  value={option.control_description}
                                  {...register(
                                    "category4FinancialTechnicalRequirements",
                                  )}


                                />
                                <label className="form-check-label">
                                  {option.control_description}
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {isCategory5Selected && question11 && (
                      <div className="col-12 mt-4">
                        <label className="form-label fw-semibold">
                          {question11.q_desc}
                        </label>

                        <div className="row">
                          {question11.options.map((option, index) => (
                            <div key={index} className="col-12 mb-2">
                              <div className="d-flex align-items-start">
                                <input
                                  type="checkbox"
                                  className="form-check-input mt-1 me-2"
                                  value={option.control_description}
                                  {...register(
                                    "category5FinancialTechnicalRequirements",
                                  )}
                                  disabled={viewMode}
                                />
                                <label className="form-check-label">
                                  {option.control_description}
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ---------------- Details of Key Managerial Personnel (KMP) ---------------- */}
          <div className="accordion-item" id="accordionKMP">
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingKMP">
                <button
                  className="accordion-button collapsed bg-info text-white"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseKMP"
                >
                  Details of Key Managerial Personnel (KMP)
                </button>
              </h2>
              <div
                id="collapseKMP"
                className="accordion-collapse collapse"
                data-bs-parent="#mainAccordion"
              >
                <div className="accordion-body">
                  <div className="row g-3">
                    <div className="col-md-4">
                      <label className="form-label">Name :</label>
                      <input
                        className="form-control"
                        name="kmp_name"
                        {...register("kmp_name", {
                          required: "KMP name is required",
                        })}
                        readOnly={viewMode}
                        disabled={viewMode}
                      />
                      {errors.kmp_name && (
                        <small className="text-danger">
                          {errors.kmp_name.message}
                        </small>
                      )}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Designation :</label>
                      <input
                        className="form-control"
                        name="kmp_designation"
                        {...register("kmp_designation", {
                          required: "KMP designation is required",
                        })}
                        readOnly={viewMode}
                        disabled={viewMode}
                      />
                      {errors.kmp_designation && (
                        <small className="text-danger">
                          {errors.kmp_designation.message}
                        </small>
                      )}
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">Official email :</label>
                      <input
                        className="form-control"
                        name="kmp_email"
                        {...register("kmp_email", {
                          required: "KMP email is required",
                        })}
                        readOnly={viewMode}
                        disabled={viewMode}
                      />
                      {errors.kmp_email && (
                        <small className="text-danger">
                          {errors.kmp_email.message}
                        </small>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Mobile number :</label>
                      <input
                        className="form-control"
                        name="kmp_mobile"
                        {...register("kmp_mobile")}
                        readOnly={viewMode}
                        disabled={viewMode}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">
                        Office telephone number :
                      </label>
                      <input
                        className="form-control"
                        name="kmpOfficePhone"
                        {...register("kmp_office_phone")}
                        readOnly={viewMode}
                        disabled={viewMode}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ---------------- Details of Chief Information Security Officer (CISO) ---------------- */}
            <div className="accordion-item" id="accordionCISO1">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed bg-info  text-white"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseCISO1"
                  >
                    Details of Chief Information Security Officer (CISO)
                  </button>
                </h2>
                <div
                  id="collapseCISO1"
                  className="accordion-collapse collapse"
                  data-bs-parent="#mainAccordion"
                >
                  <div className="accordion-body">
                    <div className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label">Name :</label>
                        <input
                          className="form-control"
                          placeholder=""
                          name="ciso_name"
                          {...register("ciso_name", {
                            required: "CISO name is required",
                          })}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                        {errors.ciso_name && (
                          <small className="text-danger">
                            {errors.ciso_name.message}
                          </small>
                        )}
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Designation :</label>
                        <input
                          className="form-control"
                          placeholder=""
                          name="ciso_designation"
                          {...register("ciso_designation", {
                            required: "CISO designation is required",
                          })}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                        {errors.ciso_designation && (
                          <small className="text-danger">
                            {errors.ciso_designation.message}
                          </small>
                        )}
                      </div>

                      <div className="col-md-4">
                        <label className="form-label">Official email :</label>
                        <input
                          className="form-control"
                          placeholder=""
                          name="ciso_email"
                          {...register("ciso_email", {
                            required: "CISO email is required",
                          })}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                        {errors.ciso_email && (
                          <small className="text-danger">
                            {errors.ciso_email.message}
                          </small>
                        )}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Mobile number :</label>
                        <input
                          className="form-control"
                          placeholder=""
                          name="ciso_mobile"
                          {...register("ciso_mobile")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">
                          Office telephone number :
                        </label>
                        <input
                          className="form-control"
                          placeholder=""
                          name="cisoOfficePhone"
                          {...register("ciso_office_phone")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ---------------- Details of Management point of Contact (MPOC) ---------------- */}
            <div className="accordion-item" id="accordionMPOC">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed bg-info  text-white"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseMPOC"
                  >
                    Details of Management point of Contact (MPOC)
                  </button>
                </h2>
                <div
                  id="collapseMPOC"
                  className="accordion-collapse collapse"
                  data-bs-parent="#mainAccordion"
                >
                  <div className="accordion-body">
                    <div className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label">Name :</label>
                        <input
                          className="form-control"
                          name="mpoc_name"
                          {...register("mpoc_name", {
                            required: "MPOC name is required",
                          })}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                        {errors.mpoc_name && (
                          <small className="text-danger">
                            {errors.mpoc_name.message}
                          </small>
                        )}
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Designation :</label>
                        <input
                          className="form-control"
                          name="mpoc_designation"
                          {...register("mpoc_designation", {
                            required: "MPOC designation is required",
                          })}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                        {errors.mpoc_designation && (
                          <small className="text-danger">
                            {errors.mpoc_designation.message}
                          </small>
                        )}
                      </div>

                      <div className="col-md-4">
                        <label className="form-label">Official email :</label>
                        <input
                          className="form-control"
                          name="mpoc_email"
                          {...register("mpoc_email", {
                            required: "MPOC email is required",
                          })}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                        {errors.mpoc_email && (
                          <small className="text-danger">
                            {errors.mpoc_email.message}
                          </small>
                        )}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Mobile number :</label>
                        <input
                          className="form-control"
                          name="mpoc_mobile"
                          {...register("mpoc_mobile", {
                            required: "MPOC mobile is required",
                          })}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                        {errors.mpoc_mobile && (
                          <small className="text-danger">
                            {errors.mpoc_mobile.message}
                          </small>
                        )}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">
                          Office telephone number :
                        </label>
                        <input
                          className="form-control"
                          name="mpocOfficePhone"
                          {...register("mpoc_office_phone")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ----------------   Details of Technical point of Contact (TPOC) ---------------- */}
            <div className="accordion-item" id="accordionTPOC">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed bg-info  text-white"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTPOC"
                  >
                    Details of Technical point of Contact (TPOC)
                  </button>
                </h2>
                <div
                  id="collapseTPOC"
                  className="accordion-collapse collapse"
                  data-bs-parent="#mainAccordion"
                >
                  <div className="accordion-body">
                    <div className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label">Name :</label>
                        <input
                          className="form-control"
                          name="tpoc_name"
                          {...register("tpoc_name", {
                            required: "TPOC name is required",
                          })}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                        {errors.tpoc_name && (
                          <small className="text-danger">
                            {errors.tpoc_name.message}
                          </small>
                        )}
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Designation :</label>
                        <input
                          className="form-control"
                          name="tpoc_designation"
                          {...register("tpoc_designation")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label">Official email :</label>
                        <input
                          className="form-control"
                          name="tpoc_email"
                          {...register("tpoc_email")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Mobile number :</label>
                        <input
                          className="form-control"
                          name="tpoc_mobile"
                          {...register("tpoc_mobile", {
                            required: "TPOC mobile is required",
                          })}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                        {errors.tpoc_mobile && (
                          <small className="text-danger">
                            {errors.tpoc_mobile.message}
                          </small>
                        )}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">
                          Office telephone number :
                        </label>
                        <input
                          className="form-control"
                          name="tpocOfficePhone"
                          {...register("tpoc_office_phone")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ----------------   Details for Grievance redressal ---------------- */}
            <div className="accordion-item" id="accordionGR">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed bg-info  text-white"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseGR"
                  >
                    Details for Grievance redressal
                  </button>
                </h2>
                <div
                  id="collapseGR"
                  className="accordion-collapse collapse"
                  data-bs-parent="#mainAccordion"
                >
                  <div className="accordion-body">
                    <div className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label">Website URL</label>
                        <input
                          className="form-control"
                          name="grievance_website"
                          {...register("grievance_website")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label">Email address :</label>
                        <input
                          className="form-control"
                          name="grievance_redressal_email"
                          {...register("grievance_redressal_email")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label">Helpdesk number </label>
                        <input
                          className="form-control"
                          name="grievance_redressal_helpdesk_no"
                          {...register("grievance_redressal_helpdesk_no")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label">
                          Grievance Officer Name
                        </label>
                        <input
                          className="form-control"
                          name="grievance_officer_name"
                          {...register("grievance_officer_name", {
                            required: "Grievance officer name is required",
                          })}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                        {errors.grievance_officer_name && (
                          <small className="text-danger">
                            {errors.grievance_officer_name.message}
                          </small>
                        )}
                      </div>

                      <div className="col-md-4">
                        <label className="form-label">
                          Grievance Officer Mobile No:
                        </label>
                        <input
                          className="form-control"
                          name="grievance_officer_mobile"
                          {...register("grievance_officer_mobile")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label">
                          Grievance Officer E-Mail ID:
                        </label>
                        <input
                          className="form-control"
                          name="grievance_officer_email"
                          {...register("grievance_officer_email")}
                          readOnly={viewMode}
                          disabled={viewMode}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ----------------    ASA infrastructure details  ---------------- */}
            <div className="accordion-item" id="accordionASA">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed bg-info  text-white"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseASA"
                  >
                    ASA infrastructure details
                  </button>
                </h2>
                <div
                  id="collapseASA"
                  className="accordion-collapse collapse"
                  data-bs-parent="#mainAccordion"
                >
                  <div className="accordion-body">
                    <div className="row g-3">
                      {/* <div className="col-md-4">
                      <label className="form-label">ASA Server Details</label>
                      <input
                        className="form-control"
                        name="asaServerDetails"
                        {...register("asaServerDetails")}
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">ASA Hardware :</label>
                      <input
                        className="form-control"
                        name="asaHardware"
                        {...register("asaHardware")}
                      />
                    </div>

                    <div className="col-md-4">
                      {" "}
                      <label className="form-label">Equipment Details </label>
                      <input
                        className="form-control"
                        name="asaEquipmentDetails"
                        {...register("asaEquipmentDetails")}
                      />
                    </div>

                    <div className="col-md-4">
                      {" "}
                      <label className="form-label">
                        Aadhaar Authentication Details
                      </label>
                      <input
                        className="form-control"
                        name="asaAadhaarDetails"
                        {...register("asaAadhaarDetails")}
                      />
                    </div> */}

                      {/* <div className="col-md-4">
                      {" "}
                      <label className="form-label">State</label>
                      <input
                        className="form-control"
                        name="kmpMobile"
                        {...register("kmpMobile")}
                      />
                    </div> */}
                      <div className="col-md-4">
                        <div className="col-md-4">
                          <label className="form-label">State</label>

                          <select
                            className="form-select"
                            {...register("state_asa_id")}
                            defaultValue=""
                            disabled={viewMode}
                          >
                            <option value="">Select State</option>

                            {states
                              .filter((state) => state.is_active)
                              .map((state) => (
                                <option
                                  key={state.state_id}
                                  value={state.state_id}
                                >
                                  {state.state_name}
                                </option>
                              ))}
                          </select>
                        </div>

                        {/* <div className="col-md-4">
                      {" "}
                      <label className="form-label">District :</label>
                      <input
                        className="form-control"
                        name="kmpMobile"
                        {...register("kmpMobile")}
                      />
                    </div> */}

                        <div className="col-md-4">
                          <label className="form-label">District</label>

                          <select
                            className="form-select"
                            {...register("district_asa_id")}
                            defaultValue=""
                            disabled={viewMode}
                          >
                            <option value="">Select District</option>

                            {districts
                              .filter(
                                (district) =>
                                  district.is_active &&
                                  district.state_id === Number(selectedAsaState),
                              )
                              .map((district) => (
                                <option
                                  key={district.district_id}
                                  value={district.district_id}
                                >
                                  {district.dist_name}
                                </option>
                              ))}
                          </select>
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">Site Address :</label>
                          <textarea
                            className="form-control"
                            rows="2"
                            name="asaAddress"
                            {...register("site_address")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          ></textarea>
                        </div>

                        {question27.length > 0 && (
                          <div className="col-12 mt-3">
                            <label className="form-label fw-semibold">
                              No. of leased lines planned at UIDAI DC (It is
                              highly recommended that ASAs create dual redundant
                              leased line connectivity to both UIDAI data centre
                              to provide AUAs with highest service availability)
                            </label>

                            <div className="row">
                              {question27.map((option, index) => (
                                <div
                                  key={index}
                                  className="col-12 col-md-6 col-lg-4 mb-2 gap-2"
                                >
                                  <div className="d-flex align-items-start">
                                    <input
                                      className="form-check-input mt-1"
                                      type="checkbox"
                                      value={option.control_id}
                                      id={`category_${index}`}
                                      {...register("leaseLinePlanned")}
                                      disabled={viewMode}
                                    />
                                    <label
                                      className="form-check-label bg-light gap-2 p-2 rounded mb-0"
                                      htmlFor={`category_${index}`}
                                    >
                                      {option.control_description}
                                    </label>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {question28.length > 0 && (
                          <div className="col-12 mt-3">
                            <label className="form-label fw-semibold">
                              Connectivity supported between AUAs/KUAs & ASA
                              (select one or more option) This could be any kind
                              of secured network depending on the needs of AUAs.
                              UIDAI recommends that this be a private leased line
                              to have better control of availability, bandwidth,
                              reliability, and security
                            </label>

                            <div className="row">
                              {question28.map((option, index) => (
                                <div
                                  key={index}
                                  className="col-12 col-md-6 col-lg-4 mb-2 gap-2"
                                >
                                  <div className="d-flex align-items-start">
                                    <input
                                      className="form-check-input mt-1"
                                      type="checkbox"
                                      value={option.control_id}
                                      id={`category_${index}`}
                                      {...register("connectivitySupported")}
                                      disabled={viewMode}
                                    />
                                    <label
                                      className="form-check-label bg-light gap-2 p-2 rounded mb-0"
                                      htmlFor={`category_${index}`}
                                    >
                                      {option.control_description}
                                    </label>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {question29.length > 0 && (
                          <div className="col-12 mt-3">
                            <label className="form-label fw-semibold">
                              Name of leased line service provider (Can select
                              multiple options – this is an indicative list;
                              additional names may be added in the Others
                              category)
                            </label>

                            <div className="row">
                              {question29.map((option, index) => (
                                <div
                                  key={index}
                                  className="col-12 col-md-6 col-lg-4 mb-2 gap-2"
                                >
                                  <div className="d-flex align-items-start">
                                    <input
                                      className="form-check-input mt-1"
                                      type="checkbox"
                                      value={option.control_id}
                                      id={`category_${index}`}
                                      {...register("leaseLineProvider")}
                                      disabled={viewMode}
                                    />
                                    <label
                                      className="form-check-label bg-light gap-2 p-2 rounded mb-0"
                                      htmlFor={`category_${index}`}
                                    >
                                      {option.control_description}
                                    </label>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* <div className="col-md-4">
                      <label className="form-label">
                        No. of leased lines planned at UIDAI DC
                      </label>
                      <input
                        className="form-control"
                        {...register("no_of_leased_lines_planned_at_uidai_dc")}
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">
                        Connectivity supported between AUAs/KUAs & ASA
                      </label>
                      <input
                        className="form-control"
                        {...register(
                          "connectivity_supported_between_aus_kuas_and_asa",
                        )}
                      />
                    </div> */}

                        {/* <div className="col-md-4">
                      <label className="form-label">
                        Name of leased line service provider
                      </label>
                      <input
                        className="form-control"
                        {...register("name_of_leased_line_service_provider")}
                      />
                    </div> */}

                        <div className="col-md-4">
                          <label className="form-label">
                            Planned leased line capacity (in Mbps)
                          </label>
                          <input
                            className="form-control"
                            {...register("planned_leased_line_capacity_in_mbps")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">
                            IP Address(es) to be whitelisted
                          </label>
                          <input
                            className="form-control"
                            {...register("ip_addresses_to_be_whitelisted")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">
                            Expected authentication transaction volume
                          </label>
                          <select
                            className="form-select"
                            {...register(
                              "expected_authentication_transaction_volume",
                            )}
                            disabled={viewMode}
                          >
                            <option value="">-- Select Volume --</option>
                            <option value="Less than 5,00,000 per day">
                              Less than 5,00,000 per day
                            </option>
                            <option value="5,00,000 - 25,00,000 per day">
                              5,00,000 - 25,00,000 per day
                            </option>
                            <option value="25,00,000 - 1,00,00,000 per day">
                              25,00,000 - 1,00,00,000 per day
                            </option>
                            <option value="More than 1,00,00,000 per day">
                              More than 1,00,00,000 per day
                            </option>
                          </select>
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">
                            Router Make & Model to be deployed
                          </label>
                          <input
                            className="form-control"
                            {...register(
                              "name_of_router_make_and_model_to_be_deployed",
                            )}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ----------------  DC (Data Centre) ---------------- */}
              <div className="accordion-item" id="accordionDC">
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingDC">
                    <button
                      className="accordion-button collapsed bg-info text-white"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseDC"
                    >
                      DC (Data Centre)
                    </button>
                  </h2>
                  <div
                    id="collapseDC"
                    className="accordion-collapse collapse"
                    data-bs-parent="#mainAccordion"
                  >
                    <div className="accordion-body">
                      <div className="row g-3">
                        <div className="col-md-4">
                          <label className="form-label">MPOC/TPOC Name</label>
                          <input
                            className="form-control"
                            name="dc_name"
                            {...register("dc_name")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">Email Address</label>
                          <input
                            className="form-control"
                            name="dc_email"
                            {...register("dc_email")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">
                            Telephone / Mobile No.
                          </label>
                          <input
                            className="form-control"
                            name="dc_mobile"
                            {...register("dc_mobile")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-12">
                          <label className="form-label">Address</label>
                          <textarea
                            className="form-control"
                            rows="2"
                            name="dc_address"
                            {...register("dc_address")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          ></textarea>
                        </div>

                        {/* <div className="col-md-4">
                      <label className="form-label">District</label>
                      <input
                        className="form-control"
                        name="dcDistrict"
                        {...register("dcDistrict")}
                      />
                    </div> */}
                        <div className="col-md-4">
                          <label className="form-label">Country</label>
                          <input
                            className="form-control"
                            name="dc_country"
                            {...register("dc_country")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">State</label>

                          <select
                            className="form-select"
                            {...register("dc_state")}
                            defaultValue=""
                            disabled={viewMode}
                          >
                            <option value="">Select State</option>

                            {states
                              .filter((state) => state.is_active)
                              .map((state) => (
                                <option
                                  key={state.state_id}
                                  value={state.state_id}
                                >
                                  {state.state_name}
                                </option>
                              ))}
                          </select>
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">District</label>

                          <select
                            className="form-select"
                            {...register("dc_district_id")}
                            defaultValue=""
                            disabled={viewMode}
                          >
                            <option value="">Select District</option>

                            {districts
                              .filter(
                                (district) =>
                                  district.is_active &&
                                  district.state_id === Number(selectedDcState),
                              )
                              .map((district) => (
                                <option
                                  key={district.district_id}
                                  value={district.district_id}
                                >
                                  {district.dist_name}
                                </option>
                              ))}
                          </select>
                        </div>

                        {/* <div className="col-md-4">
                      <label className="form-label">State</label>
                      <input
                        className="form-control"
                        name="dcState"
                        {...register("dcState")}
                      />
                    </div> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ----------------  DR (Data Recovery Centre) ---------------- */}
              <div className="accordion-item" id="accRouter">
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed bg-info text-white"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#colRouter"
                    >
                      DR (Data Recovery Centre)
                    </button>
                  </h2>

                  <div
                    id="colRouter"
                    className="accordion-collapse collapse"
                    data-bs-parent="#mainAccordion"
                  >
                    <div className="accordion-body">
                      <div className="row g-3">
                        <div className="col-md-4">
                          <label className="form-label">MPOC/TPOC Name</label>
                          <input
                            className="form-control"
                            name="dr_name"
                            {...register("dr_name")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">Email Address</label>
                          <input
                            className="form-control"
                            name="dr_email"
                            {...register("dr_email")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">
                            Telephone / Mobile No.
                          </label>
                          <input
                            className="form-control"
                            name="dr_mobile"
                            {...register("dr_mobile")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">DR Tier</label>
                          <input
                            className="form-control"
                            placeholder="DR Tier"
                            name="dr_tier"
                            {...register("dr_tier")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">Address</label>
                          <textarea
                            className="form-control"
                            rows="2"
                            name="dr_address"
                            {...register("dr_address")}
                            onChange={handleChange}
                            readOnly={viewMode}
                            disabled={viewMode}
                          ></textarea>
                        </div>
                        <div className="col-md-4">
                          <label className="form-label">Country</label>
                          <input
                            className="form-control"
                            name="dr_country"
                            {...register("dr_country")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">State</label>

                          <select
                            className="form-select"
                            {...register("drc_state_id")}
                            defaultValue=""
                            disabled={viewMode}
                          >
                            <option value="">Select State</option>

                            {states
                              .filter((state) => state.is_active)
                              .map((state) => (
                                <option
                                  key={state.state_id}
                                  value={state.state_id}
                                >
                                  {state.state_name}
                                </option>
                              ))}
                          </select>
                        </div>

                        <div className="col-md-4">
                          <label className="form-label">District</label>

                          <select
                            className="form-select"
                            {...register("drc_district_id")}
                            defaultValue=""
                            disabled={viewMode}
                          >
                            <option value="">Select District</option>

                            {districts
                              .filter(
                                (district) =>
                                  district.is_active &&
                                  district.state_id === Number(selectedDrState),
                              )
                              .map((district) => (
                                <option
                                  key={district.district_id}
                                  value={district.district_id}
                                >
                                  {district.dist_name}
                                </option>
                              ))}
                          </select>
                        </div>

                        {/* <div className="col-md-4">
                      <label className="form-label">State</label>
                      <input
                        className="form-control"
                        name="drState"
                        {...register("drState")}
                      />
                    </div> */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ---------------- AUA/KUAs Related Information ---------------- */}
              <div className="accordion-item" id="accordionDCDR">
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed bg-info text-white"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseDCDR"
                    >
                      AUA/KUAs Related Information
                    </button>
                  </h2>
                  <div
                    id="collapseDCDR"
                    className="accordion-collapse collapse"
                    data-bs-parent="#mainAccordion"
                  >
                    <div className="accordion-body">
                      <div className="row g-3">
                        {question34.length > 0 && (
                          <div className="col-12 mt-3">
                            <label className="form-label fw-semibold">
                              Geographies Catered/ Territorial extent
                            </label>

                            <div className="row">
                              {question34.map((option, index) => (
                                <div
                                  key={index}
                                  className="col-12 col-md-6 col-lg-4 mb-2 gap-2"
                                >
                                  <div className="d-flex align-items-start">
                                    <input
                                      className="form-check-input mt-1"
                                      type="checkbox"
                                      value={option.control_id}
                                      id={`category_${index}`}
                                      {...register("geographies_catered")}
                                      readOnly={viewMode}
                                      disabled={viewMode}
                                    />
                                    <label
                                      className="form-check-label bg-light gap-2 p-2 rounded mb-0"
                                      htmlFor={`category_${index}`}
                                    >
                                      {option.control_description}
                                    </label>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {question35.length > 0 && (
                          <div className="col-12 mt-4 mainborder rounded-2 p-4 bg-white shadow-sm">
                            <div className="question-header bg-gradient-light border-bottom pb-3 mb-4">
                              <h6 className="mb-2 fw-semibold text-dark">
                                AUA/KUA Supported
                              </h6>
                              <small className="text-muted">
                                (Select any one option)
                              </small>
                            </div>

                            <div className="row">
                              {question35.map((option, index) => (
                                <div
                                  key={index}
                                  className="col-12 col-md-6 col-lg-4 mb-2 gap-2"
                                >
                                  <div className="d-flex align-items-start">
                                    <input
                                      className="form-check-input mt-1"
                                      type="checkbox"
                                      value={option.control_id}
                                      id={`category_${index}`}
                                      {...register("aua_kua_supported")}
                                      readOnly={viewMode}
                                      disabled={viewMode}
                                    />
                                    <label
                                      className="form-check-label bg-light gap-2 p-2 rounded mb-0"
                                      htmlFor={`category_${index}`}
                                    >
                                      {option.control_description}
                                    </label>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* <div className="col-md-4">
                      <label className="form-label">AUA/KUA Supported</label>
                      <input
                        className="form-control"
                        name="drLocation"
                        {...register("Supported")}
                      />
                    </div> */}
                        {/* <div className="col-md-6">
                      <label className="form-label">
                        {" "}
                        Details of Audit certificate with reports
                      </label>
                      <input
                        className="form-control"
                        name="publicDataPrivacyPolicy"
                        {...register("data_privacy_policy")}
                      />
                    </div> */}
                        <div className="col-md-6">
                          <label className="form-label">
                            {" "}
                            Details of fraud monitoring capabilities
                          </label>
                          <input
                            className="form-control"
                            name="fraudMonitoring"
                            {...register("fraud_monitoring_capabilities_details")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label">
                            {" "}
                            Published Data Privacy Policy in line with UIDAI
                            requirements and IT Act 2011
                          </label>
                          <input
                            className="form-control"
                            name="publishedDataPrivacyPolicy"
                            {...register("data_privacy_policy")}
                            readOnly={viewMode}
                            disabled={viewMode}
                          />
                        </div>

                        {/* Row 2: File Uploads (Registration + License) */}
                        <div className="col-md-6">
                          <div className="upload-card border rounded-3 p-3 bg-light h-100">
                            <label className="form-label fw-semibold mb-2">
                              Details of DC/DR Certification{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <ReusableFileUpload
                              className="form-control"
                              name="DCDR"
                              {...register("dc_dr_certification_details")}
                              files={filesByType.DCDR}
                              onUpload={handleUploadFiles}
                              onAddFile={(files) => addFiles("DCDR", files)}
                              onViewFile={(index) => viewFile("DCDR", index)}
                              onDeleteFile={(index) => deleteFile("DCDR", index)}
                              accept=".pdf,.jpg,.png"
                              multiple
                              emptyText="No registration files added"
                              type="DCDR"
                              viewMode={viewMode}
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="upload-card border rounded-3 p-3 bg-light h-100">
                            <label className="form-label fw-semibold mb-2">
                              {" "}
                              Details of Audit Certification with report{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <ReusableFileUpload
                              className="form-control"
                              name="AUDIT"
                              {...register("audit_certificate_details")}
                              files={filesByType.AUDIT}
                              onUpload={handleUploadFiles}
                              onAddFile={(files) => addFiles("AUDIT", files)}
                              onViewFile={(index) => viewFile("AUDIT", index)}
                              onDeleteFile={(index) => deleteFile("AUDIT", index)}
                              accept=".pdf,.jpg,.png"
                              multiple
                              emptyText="No registration files added"
                              type="AUDIT"
                              viewMode={viewMode}
                            />
                          </div>
                        </div>

                        {question40.length > 0 && (
                          <div className="col-12 mt-3">
                            <label className="form-label fw-semibold">
                              Confirmation that the applicant has perused and
                              understood UIDAI’s Information Security Policy
                              –External Ecosystem – Authentication Service Agency
                              v6.0 (Copy of the said policy document, after
                              affixing the signatures of the authorised signatory,
                              to be attached)
                            </label>

                            <div className="row">
                              {question40.map((option, index) => (
                                <div
                                  key={index}
                                  className="col-12 col-md-6 col-lg-4 mb-2 gap-2"
                                >
                                  <div className="d-flex align-items-start">
                                    <input
                                      className="form-check-input mt-1"
                                      type="checkbox"
                                      value={option.control_id}
                                      id={`category_${index}`}
                                      {...register("confirmation")}
                                      readOnly={viewMode}
                                      disabled={viewMode}
                                    />
                                    <label
                                      className="form-check-label bg-light gap-2 p-2 rounded mb-0"
                                      htmlFor={`category_${index}`}
                                    >
                                      {option.control_description}
                                    </label>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ---------------- Declaration ---------------- */}
          <div className="card shadow-sm border-0 mt-4">
            <div
              className="card-header text-dark fw-semibold"
              style={{ backgroundColor: "#e0e0ddd7" }}
            >
              <h5 className="mb-1 text-center">AUA/KUA & UIDAI Declarations</h5>
            </div>

            <div className="card-body">
              <div className="d-flex align-items-start">
                <input
                  className="form-check-input mt-1 me-2"
                  type="checkbox"
                  name="ddlAccepted"
                  id="ddlAccepted"
                  readOnly={viewMode}
                  disabled={viewMode}
                />
                <label className="form-check-label" htmlFor="ddlAccepted">
                  I have read and understood UIDAI’s guidelines and agree to
                  comply with all applicable rules and regulations.
                </label>
              </div>
            </div>
          </div>

          {/* ---------------- Submit ---------------- */}
          <div className="text-end">
            {/* <button type="submit" className="submit-btn btn-info btn-md mt-3">
            Submit
          </button> */}
            {!viewMode && (
              <button
                type="submit"
                className="submit-btn btn-info btn-md mt-3"
                disabled={loading}
              >
                {/* {loading ? "Submitting..." : "Submit Application"} */}
                {loading
                  ? isEditMode
                    ? "Updating..."
                    : "Submitting..."
                  : isEditMode
                    ? "Update Application"
                    : "Submit Application"}
              </button>
            )}
          </div>
          {showPreview && (
            <div className="modal fade show d-block" tabIndex="-1">
              <div className="modal-dialog modal-xl">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5>File Preview</h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={closePreview}
                    />
                  </div>
                  <div className="modal-body p-0" style={{ height: "70vh" }}>
                    {previewType === "image" && (
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="img-fluid w-100 h-100"
                        style={{ objectFit: "contain" }}
                      />
                    )}
                    {previewType === "pdf" && (
                      <iframe
                        src={previewUrl}
                        className="w-100 h-100"
                        title="PDF"
                      />
                    )}
                    {previewType === "other" && (
                      <div className="d-flex justify-content-center align-items-center h-100">
                        <p className="text-muted">Preview not supported</p>
                      </div>
                    )}
                  </div>
                  <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={closePreview}>
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};
