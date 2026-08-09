import React, { useEffect } from "react";
import Swal from "sweetalert2";

function SweetAlert({ show, setIsAlertVisible, ...rest }) {
  useEffect(() => {
    if (!show) return;

    Swal.fire({
      ...rest,
    }).then(() => {
      setIsAlertVisible(false);
    });
  }, [show, setIsAlertVisible]);

  return null;
}

export default SweetAlert;