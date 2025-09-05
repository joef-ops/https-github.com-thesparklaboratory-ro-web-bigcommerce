import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { useId } from "react";

function EmailChangeModal({
  open,
  handleClose,
}: {
  open: boolean;
  handleClose: () => void;
}) {
  const titleId = useId();
  const descriptionId = useId();
  
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <DialogTitle id={titleId}>
        {"Email Change Detected"}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id={descriptionId}>
          You have changed your email. For security reasons, you need to log
          back in with your new email address.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} variant={"secondary"} autoFocus>
          Log In
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default EmailChangeModal;
