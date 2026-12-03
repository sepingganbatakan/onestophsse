import { useCallback, useEffect, useState } from 'react';
import { AdminView } from './components/admin/AdminView';
import { ErrorSnackbar } from './components/layout/ErrorSnackbar';
import { StatusBanner } from './components/layout/StatusBanner';
import { StickyHeader } from './components/layout/StickyHeader';
import { GreetingCard } from './components/request-form/GreetingCard';
import { ProfileCard } from './components/request-form/ProfileCard';
import { RequestDetailsCard } from './components/request-form/RequestDetailsCard';
import { RequestTypeGrid } from './components/request-form/RequestTypeGrid';
import { StickySubmitBar } from './components/request-form/StickySubmitBar';
import { SuccessCard } from './components/request-form/SuccessCard';
import { RequestListView } from './components/request-list/RequestListView';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { useUserProfile } from './hooks/useUserProfile';
import {
  ApiError,
  createHsseRequest,
  fetchHsseRequests,
  updateHsseRequestStatus,
} from './services/api';
import { enqueueOfflineRequest, loadOfflineQueue } from './services/storage';
import {
  AppView,
  CreateRequestPayload,
  HsseRequest,
  QueuedRequestItem,
  RequestStatus,
  RequestType,
  UrgencyLevel,
} from './types/request';

interface FormErrors {
  name?: string;
  department?: string;
  whatsAppNumber?: string;
  itemName?: string;
  quantity?: string;
}

export function App() {
  const [activeView, setActiveView] = useState<AppView>('form');

  // Server data & loading/error state
  const [requests, setRequests] = useState<HsseRequest[]>([]);
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [snackbar, setSnackbar] = useState<{
    message: string;
    retryAction?: () => void;
  } | null>(null);
  const [syncedNotice, setSyncedNotice] = useState<string | null>(null);

  // Form state (progressive disclosure)
  const {
    profile,
    isComplete: isProfileComplete,
    isEditing: isEditingProfile,
    setIsEditing: setIsEditingProfile,
    updateProfile,
    collapseIfComplete,
  } = useUserProfile();

  const [selectedType, setSelectedType] = useState<RequestType | null>(null);
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [urgency, setUrgency] = useState<UrgencyLevel>('Normal');
  const [notes, setNotes] = useState('');
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    request: HsseRequest | null;
    queuedOffline: boolean;
  } | null>(null);

  const [queuedItems, setQueuedItems] = useState<QueuedRequestItem[]>(() => loadOfflineQueue());

  const loadRequests = useCallback(async () => {
    setIsLoadingList(true);
    try {
      const data = await fetchHsseRequests();
      setRequests(data);
      setSnackbar(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Gagal memuat daftar permintaan.';
      setSnackbar({
        message,
        retryAction: () => {
          void loadRequests();
        },
      });
    } finally {
      setIsLoadingList(false);
    }
  }, []);

  const handleQueueSynced = useCallback(
    (sentCount: number) => {
      setQueuedItems(loadOfflineQueue());
      setSyncedNotice(`${sentCount} permintaan offline berhasil dikirim.`);
      window.setTimeout(() => setSyncedNotice(null), 5000);
      void loadRequests();
    },
    [loadRequests]
  );

  const { isOnline, queuedCount, isSyncing, refreshQueueCount } = useOnlineStatus(handleQueueSynced);

  useEffect(() => {
    if (navigator.onLine) {
      void loadRequests();
    }
  }, [loadRequests]);

  const handleSelectRequestType = (type: RequestType) => {
    setSelectedType(type);
    setSubmissionResult(null);
    collapseIfComplete(profile);
  };

  const validateForm = (): boolean => {
    const errors: FormErrors = {};

    if (!profile.name.trim()) {
      errors.name = 'Nama lengkap wajib diisi.';
    }
    if (!profile.department.trim()) {
      errors.department = 'Departemen wajib dipilih atau diisi.';
    }
    const waDigits = profile.whatsAppNumber.replace(/\D/g, '');
    if (waDigits.length < 8) {
      errors.whatsAppNumber = 'Masukkan nomor WhatsApp yang valid (min. 8 digit).';
    }
    if (!itemName.trim()) {
      errors.itemName = 'Nama item atau layanan wajib diisi.';
    }
    if (quantity < 1) {
      errors.quantity = 'Jumlah minimal 1.';
    }

    setFormErrors(errors);

    if (errors.name || errors.department || errors.whatsAppNumber) {
      setIsEditingProfile(true);
    }

    return Object.keys(errors).length === 0;
  };

  const submitPayload = async (payload: CreateRequestPayload) => {
    setIsSubmitting(true);
    setSnackbar(null);

    if (!navigator.onLine) {
      enqueueOfflineRequest(payload);
      refreshQueueCount();
      setQueuedItems(loadOfflineQueue());
      setSubmissionResult({ request: null, queuedOffline: true });
      setIsSubmitting(false);
      return;
    }

    try {
      const created = await createHsseRequest(payload);
      setRequests((prev) => [created, ...prev]);
      setSubmissionResult({ request: created, queuedOffline: false });
    } catch (err) {
      if (err instanceof ApiError && err.isNetworkError) {
        enqueueOfflineRequest(payload);
        refreshQueueCount();
        setQueuedItems(loadOfflineQueue());
        setSubmissionResult({ request: null, queuedOffline: true });
      } else {
        const message =
          err instanceof Error ? err.message : 'Gagal mengirim permintaan.';
        setSnackbar({
          message,
          retryAction: () => {
            void submitPayload(payload);
          },
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = () => {
    if (!selectedType) return;
    if (!validateForm()) return;

    const payload: CreateRequestPayload = {
      requestType: selectedType,
      itemName: itemName.trim(),
      quantity,
      urgency,
      requesterName: profile.name.trim(),
      department: profile.department.trim(),
      whatsAppNumber: profile.whatsAppNumber.trim(),
      notes: notes.trim() || undefined,
    };

    void submitPayload(payload);
  };

  const handleResetForNewRequest = () => {
    setSubmissionResult(null);
    setSelectedType(null);
    setItemName('');
    setQuantity(1);
    setUrgency('Normal');
    setNotes('');
    setFormErrors({});
    collapseIfComplete(profile);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminStatusUpdate = async (id: number, status: RequestStatus) => {
    setUpdatingId(id);
    setSnackbar(null);
    try {
      const updated = await updateHsseRequestStatus(id, status);
      setRequests((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Gagal memperbarui status permintaan.';
      setSnackbar({
        message,
        retryAction: () => {
          void handleAdminStatusUpdate(id, status);
        },
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingCount = requests.filter((r) => r.status === 'Pending').length;
  const showStickySubmit =
    activeView === 'form' && selectedType !== null && submissionResult === null;

  return (
    <div className="app-shell">
      <StickyHeader
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          if (view !== 'form' && navigator.onLine) {
            void loadRequests();
          }
        }}
        pendingCount={pendingCount}
      />

      <StatusBanner
        isOnline={isOnline}
        isSyncing={isSyncing}
        queuedCount={queuedCount}
        syncedNotice={syncedNotice}
      />

      <main className={`main-container ${showStickySubmit ? 'with-sticky-bar' : ''}`}>
        {activeView === 'form' && (
          <>
            <GreetingCard />

            {submissionResult ? (
              <SuccessCard
                submittedRequest={submissionResult.request}
                queuedOffline={submissionResult.queuedOffline}
                onNewRequest={handleResetForNewRequest}
                onViewStatus={() => {
                  setActiveView('status');
                  if (navigator.onLine) void loadRequests();
                }}
              />
            ) : (
              <>
                <ProfileCard
                  profile={profile}
                  isEditing={isEditingProfile}
                  isComplete={isProfileComplete}
                  errors={{
                    name: formErrors.name,
                    department: formErrors.department,
                    whatsAppNumber: formErrors.whatsAppNumber,
                  }}
                  onChange={(next) => {
                    updateProfile(next);
                    setFormErrors((prev) => ({
                      ...prev,
                      name: undefined,
                      department: undefined,
                      whatsAppNumber: undefined,
                    }));
                  }}
                  onEdit={() => setIsEditingProfile(true)}
                  onSaveAndCollapse={() => setIsEditingProfile(false)}
                />

                <RequestTypeGrid
                  selectedType={selectedType}
                  onSelect={handleSelectRequestType}
                />

                {selectedType && (
                  <RequestDetailsCard
                    requestType={selectedType}
                    itemName={itemName}
                    quantity={quantity}
                    urgency={urgency}
                    notes={notes}
                    errors={{
                      itemName: formErrors.itemName,
                      quantity: formErrors.quantity,
                    }}
                    onChangeItemName={(val) => {
                      setItemName(val);
                      setFormErrors((prev) => ({ ...prev, itemName: undefined }));
                    }}
                    onChangeQuantity={(val) => {
                      setQuantity(val);
                      setFormErrors((prev) => ({ ...prev, quantity: undefined }));
                    }}
                    onChangeUrgency={setUrgency}
                    onChangeNotes={setNotes}
                  />
                )}
              </>
            )}
          </>
        )}

        {activeView === 'status' && (
          <RequestListView
            requests={requests}
            queuedItems={queuedItems}
            isLoading={isLoadingList}
            onRefresh={() => void loadRequests()}
          />
        )}

        {activeView === 'admin' && (
          <AdminView
            requests={requests}
            isLoading={isLoadingList}
            updatingId={updatingId}
            onRefresh={() => void loadRequests()}
            onUpdateStatus={(id, status) => void handleAdminStatusUpdate(id, status)}
          />
        )}
      </main>

      <StickySubmitBar
        visible={showStickySubmit}
        isSubmitting={isSubmitting}
        isOnline={isOnline}
        onSubmit={handleSubmit}
      />

      <ErrorSnackbar
        message={snackbar?.message ?? null}
        onRetry={snackbar?.retryAction}
        onDismiss={() => setSnackbar(null)}
      />
    </div>
  );
}

export default App;
