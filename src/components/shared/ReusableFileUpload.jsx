import { Eye, Trash2 } from "lucide-react";
import React, { useState } from "react";
import "./ReusableFileUpload.css";

const ReusableFileUpload = ({
  label = "(Please attach copy of the document, if applicable) ",
  files = [],
  onAddFile,
  onDeleteFile,
  onViewFile,
  onUpload, // new callback to handle file uploads
  accept = "*",
  multiple = false,
  emptyText = "No files added",
  type,
  viewMode = false,
  showDocumentValue = false,
}) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [remark, setRemark] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    setSelectedFiles(
      files.map((file) => ({
        file,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
      })),
    );
  };

  const onAddFields = async () => {
    if (selectedFiles.length === 0) return;

    const finalFiles = selectedFiles.map((f) => ({
      ...f,
      remark,
      type,
    }));

    // Call the upload callback if provided
    if (onUpload) {
      setUploading(true);
      try {
        await onUpload(finalFiles);
      } catch (error) {
        console.error("Upload error:", error);
        alert(error.message || "File upload failed");
        setUploading(false);
        return;
      }
      setUploading(false);
    }

    // Add files to UI list
    onAddFile(finalFiles);

    // Reset after add
    setSelectedFiles([]);
    // setRemark("");

    // reset input
    const input = document.getElementById(`fileInput-${type}`);
    if (input) input.value = "";
  };





  return (
    <>
      <div className="mb-2">
        {/* Remark - Hide in view mode */}
        {!viewMode && (
          <input
            className="form-control form-control-sm mb-2"
            rows="2"
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
          />
        )}

        <label className="section-label">{label}</label>
        {showDocumentValue && (
          <div className="document-value-display mb-2 p-2 border rounded bg-light">
            <span className="document-value">{label}</span>
          </div>
        )}


        {/* Hidden file input - Hide in view mode */}
        {!viewMode && (
          <>
            <input
              type="file"
              id={`fileInput-${type}`}
              hidden
              accept={accept}
              multiple={multiple}
              onChange={handleFileChange}
            />

            {/* File + Add button in same row */}
            <div className="file-button-group d-flex gap-2">
              <button
                type="button"
                className="custom-btn flex-grow-1"
                onClick={() => document.getElementById(`fileInput-${type}`).click()}
              >
                {selectedFiles.length > 0
                  ? selectedFiles[0]?.fileName
                  : "Choose File"}
              </button>

              <button
                type="button"
                className="custom-btn add-btn px-3"
                onClick={onAddFields}
                disabled={uploading}
              >
                {uploading ? "..." : "+"}
              </button>
            </div>
          </>
        )}
      </div>

      <table
        className="table table-bordered table-sm mt-2"
        style={{ background: "#fff" }}
      >
        <thead className="table-light">
          <tr>
            <th style={{ width: "10%" }}>Sl</th>
            {/* <th style={{ width: "25%" }}>Remark</th> */}
            <th style={{ width: viewMode ? "60%" : "45%" }}>File Name</th>
            <th style={{ width: "20%" }}>View</th>
            {!viewMode && <th style={{ width: "20%" }}>Action</th>}
          </tr>
        </thead>

        <tbody>
          {files.length > 0 ? (
            files.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                {/* <td>{item.remark}</td> */}
                <td>
                  {item.fileName
                    ? item.fileName.split("/").pop()
                    : item.path?.split("/").pop() || item.file_path?.split("/").pop() || "File"}
                </td>
                {/* <td>{item.remarks || item.remark}</td>
                                <td>{item.fileName || item.accessibleUrl?.split("/").pop()}</td> */}
                <td>
                  <button
                    type="button"
                    className="btn btn-warning btn-sm"
                    onClick={() => onViewFile(index)}
                  >
                    <Eye size={14} />
                  </button>
                </td>
                {!viewMode && (
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onDeleteFile(index)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={viewMode ? "3" : "4"} className="text-center text-muted">
                {emptyText}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
};

export default ReusableFileUpload;
