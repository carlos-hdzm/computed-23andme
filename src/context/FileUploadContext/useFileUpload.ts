import { useCallback, useContext } from "react";
import {
  FileUploadContext,
  FileUploadDispatchContext,
  FileUploadPropsContext,
} from "./FileUploadContextProvider";
import {
  MAX_FILE_SIZE,
  MAX_FILE_SIZE_MB,
  FILE_TOO_LARGE_ERROR_CAUSE,
} from "../../constants/fileProcessing";
import type { ComputedData, DataAction } from "../../types";
import getSampleContextData from "../sample-data";
import contextActions from "../actions";
import errorLogger from "../../util/error-logger";

type UseFileUploadProps<T> = {
  processData?: (csvStr: string) => Promise<T>;
};

const useFileUpload = <T extends ComputedData>({
  processData,
}: UseFileUploadProps<T> = {}) => {
  const { isInitial, isPending, error, isDone, isSampleData } =
    useContext(FileUploadContext);
  const {
    setFile,
    setIsInitial,
    setIsPending,
    setError,
    setIsDone,
    setIsSampleData,
  } = useContext(FileUploadDispatchContext);
  const { onResolve } = useContext(FileUploadPropsContext);

  const processFile = useCallback(
    (file: File) => {
      if (isPending || !processData) return;

      setIsInitial(false);
      if (file.size > MAX_FILE_SIZE) {
        setError(
          new Error(
            `File size exceeds the maximum limit of ${MAX_FILE_SIZE_MB} MB`,
            { cause: FILE_TOO_LARGE_ERROR_CAUSE },
          ),
        );
        return;
      }

      setFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const csvStr = event.target?.result as string;
          processData(csvStr)
            .then((data: T) => {
              onResolve(data);
              setIsDone(true);
            })
            .catch((err: Error) => {
              const loggedError = 
                err
                  ? err
                  : /* v8 ignore next -- @preserve */ new Error(
                      "Unknown error processing data",
                    );
              setError(loggedError);
              errorLogger("Error processing data", loggedError);
            })
            .finally(() => {
              setIsPending(false);
            });

          setIsPending(true);
        } catch (err) {
          const loggedError =
            err
              ? (err as Error)
              : /* v8 ignore next -- @preserve */ new Error(
                  "Unknown error reading file",
                );
          setError(loggedError);
          setIsPending(false);
          errorLogger("Error processing file", loggedError);
        }
      };
      reader.onerror = (event) => {
        const loggedError =
          (event.target?.error as Error) ||
            new Error("Unknown error reading file");
        setError(loggedError);
        setIsPending(false);
        errorLogger("Error processing file", loggedError);
      };

      reader.readAsText(file);
    },
    [
      isPending,
      processData,
      onResolve,
      setFile,
      setIsInitial,
      setIsPending,
      setError,
      setIsDone,
    ],
  );

  const handleSampleData = useCallback(
    (dispatch: React.ActionDispatch<[DataAction]>) => () => {
      setIsInitial(false);

      try {
        getSampleContextData()
          .then((sampleData) => {
            dispatch(contextActions.setSampleData(sampleData));
            setIsDone(true);
            setIsSampleData(true);
            if (error) setError(null);
          })
          .catch((err: Error) => {
            const loggedError =
              err
                ? err
                : /* v8 ignore next -- @preserve */ new Error(
                    "Unknown error setting sample data",
                  );
            setError(loggedError);
            errorLogger("Error setting sample data", loggedError);
          })
          .finally(() => {
            setIsPending(false);
          });

        setIsPending(true);
      } catch (err) {
        const loggedError =
          err
            ? (err as Error)
            : /* v8 ignore next -- @preserve */ new Error(
                "Unknown error setting sample data",
              );
        setError(loggedError);
        setIsPending(false);
        errorLogger("Error setting sample data", loggedError);
      }
    },
    [setIsInitial, setIsPending, setError, setIsDone, setIsSampleData, error],
  );

  const reset = useCallback(() => {
    setFile(null);
    setIsInitial(true);
    setIsPending(false);
    setError(null);
    setIsDone(false);
    if (isSampleData) setIsSampleData(false);
  }, [
    setFile,
    setIsInitial,
    setIsPending,
    setError,
    setIsDone,
    isSampleData,
    setIsSampleData,
  ]);

  return {
    processFile,
    reset,
    handleSampleData,
    state: {
      isInitial,
      isPending,
      error,
      isDone,
      isSampleData,
    },
  };
};

export default useFileUpload;
