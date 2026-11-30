/*
 * Copyright © 2023 Bayun Systems, Inc. All rights reserved.
 */
 
package com.bayun.S3wrapper;

import android.content.Context;
import android.os.Bundle;
import android.os.Handler;
import android.os.Message;

import com.amazonaws.mobileconnectors.s3.transferutility.TransferListener;
import com.amazonaws.mobileconnectors.s3.transferutility.TransferObserver;
import com.amazonaws.mobileconnectors.s3.transferutility.TransferState;
import com.amazonaws.mobileconnectors.s3.transferutility.TransferUtility;
import com.amazonaws.services.s3.AmazonS3;
import com.bayun.R;
import com.bayun.app.BayunApplication;
import com.bayun.util.Constants;
import com.bayunsystems.bayunsdk.BayunSDK;
import kotlin.Unit;

import java.io.File;
import java.util.HashSet;
import java.util.Set;


/**
 * The transfer manager is a high-level class for applications to upload and
 * download files. It inserts upload and download records into the database and
 * starts a Service to execute the tasks in the background. Here is the usage:
 * <p/>
 * <pre>
 * SecureTransferObserver transfer = secureTransferUtility.upload(bucket, key, file);
 * transfer.setListener(new TransferListener() {
 *     public onProgressChanged(int id, long bytesCurrent, long bytesTotal) {
 *         // update progress bar
 *         progressBar.setProgress(bytesCurrent);
 *     }
 *
 *     public void onStateChanged(int id, TransferState state) {
 *     }
 *
 *     public void onError(int id, Exception ex) {
 *     }
 * } });
 *
 *
 *
 */

public class SecureTransferUtility extends TransferUtility {

    // Encryption Policy constants (matching BayunEnums.h)
    public static final int ENCRYPTION_POLICY_NONE = 0;
    public static final int ENCRYPTION_POLICY_DEFAULT = 1;
    public static final int ENCRYPTION_POLICY_COMPANY = 2;
    public static final int ENCRYPTION_POLICY_EMPLOYEE = 3;
    public static final int ENCRYPTION_POLICY_GROUP = 4;
    public static final int ENCRYPTION_POLICY_GROUP_ASYMMETRIC = 5;

    // Key Generation Policy constants (matching BayunEnums.h)
    public static final int KEY_GENERATION_POLICY_DEFAULT = 0;
    public static final int KEY_GENERATION_POLICY_STATIC = 1;
    public static final int KEY_GENERATION_POLICY_ENVELOPE = 2;
    public static final int KEY_GENERATION_POLICY_CHAIN = 3;

    private final Context context;
    // Track files that are already locked (to skip re-locking during upload)
    private static final Set<String> lockedFilePaths = new HashSet<>();

    /**
     * Constructs a new TransferUtility specifying the client to use and
     * initializes configuration of TransferUtility and a key for S3 client weak
     * reference.
     *
     * @param s3      The client to use when making requests to Amazon S3
     * @param context The current context
     */
    public SecureTransferUtility(AmazonS3 s3, Context context) {
        super(s3, context);
        this.context = context;
        // BayunSDK is initialized in BayunApplication - no need to create instance here
    }

    /**
     * Starts uploading the locked file to the given bucket, using the given key
     *
     * @param bucket The name of the bucket to upload the new object to.
     * @param key    The key in the specified bucket by which to store the new object.
     * @param file   The file to upload.
     */

    public void secureUpload(String bucket, String key, File file, TransferListener transferListener) {
        Handler.Callback success = msg -> {
            TransferObserver transferObserver = super.upload(bucket, key, file);
            setUploadTransferListener(transferListener, transferObserver);

            return false;
        };

        Handler.Callback failure = msg -> {
            transferListener.onError(1, new Exception(msg.getData().getString(Constants.ERROR)));
            return false;
        };

        String filePath = file.getAbsolutePath();
        
        // Check if file is already locked (skip lock step if so)
        if (lockedFilePaths.contains(filePath)) {
            // File is already locked, skip lock step and proceed directly to upload
            android.util.Log.d("SecureTransferUtility", "File already locked, skipping lock step: " + filePath);
            postSuccessCallback(context, success);
            return;
        }

        String groupId = null;
        int encryptionPolicyOnDevice = getEncryptionPolicyOnDevice();

        if (encryptionPolicyOnDevice == ENCRYPTION_POLICY_GROUP
                || encryptionPolicyOnDevice == ENCRYPTION_POLICY_GROUP_ASYMMETRIC) {
            groupId = getGroupId();
        }

        // Use new BayunSDK API with callbacks
        // Note: getInstance() is a Kotlin companion object method, accessible from Java
        BayunSDK.Companion.getInstance().lockFile(
                filePath,
                encryptionPolicyOnDevice,
                getKeyGenerationPolicyOnDevice(),
                groupId,
                lockedFilePath -> {
                    postSuccessCallback(context, success);
                    return Unit.INSTANCE;
                },
                error -> {
                    postFailureCallback(context, failure, error);
                    return Unit.INSTANCE;
                }
        );
    }
    
    /**
     * Mark a file as locked (to skip re-locking during upload).
     * This should be called after detecting that a file is already locked.
     *
     * @param filePath The absolute path of the locked file
     */
    public static void markFileAsLocked(String filePath) {
        if (filePath != null) {
            lockedFilePaths.add(filePath);
        }
    }
    
    /**
     * Clear the locked file marker for a file.
     * This should be called after unlocking a file.
     *
     * @param filePath The absolute path of the file
     */
    public static void clearLockedFileMarker(String filePath) {
        if (filePath != null) {
            lockedFilePaths.remove(filePath);
        }
    }

    /**
     * Starts downloading the S3 object specified by the bucket and the key to
     * the file, then unlock the file.
     *
     * @param bucket The name of the bucket containing the object to download.
     * @param key    The key under which the object to download is stored.
     * @param file   The file to download the object's data to.
     * @return A SecureTransferObserver used to track download progress and state
     */
    public TransferObserver secureDownload(String bucket, String key, File file,
                                           TransferListener transferListener) {
        TransferObserver transferObserver = super.download(bucket, key, file);
        //SecureTransferObserver secureTransferObserver = new SecureTransferObserver(transferObserver, context);
        //secureTransferObserver.setFileType("download");
        setDownloadTransferListener(transferListener, transferObserver);
        return transferObserver;
    }

    /**
     * Gets the encryption policy saved on device
     *
     * @return encryption policy saved on device
     */
    public static int getEncryptionPolicyOnDevice() {
        // default encryption policy is Company (2) to match iOS and Android TestActivity
        return BayunApplication.tinyDB.getInt(Constants.SHARED_PREFERENCES_CURRENT_ENCRYPTION_POLICY_ON_DEVICE,
                2);
    }

    /**
     * Sets the encryption policy saved on device
     *
     * @param policy encryption policy saved on device
     */
    public static void setEncryptionPolicyOnDevice(int policy) {
        BayunApplication.tinyDB.putInt(Constants.SHARED_PREFERENCES_CURRENT_ENCRYPTION_POLICY_ON_DEVICE,
                policy);
    }

    /**
     * Gets the key generation policy.
     *
     * @return Key generation policy
     */
    public static int getKeyGenerationPolicyOnDevice() {
        // default key generation policy is Static (1) to match iOS and Android TestActivity
        return BayunApplication.tinyDB.getInt(Constants.SHARED_PREFERENCES_KEY_GENERATION_POLICY_ON_DEVICE,
                1);
    }

    /**
     * Sets the key generation policy.
     *
     * @param keyGenerationPolicyOnDevice policy to be saved as key generation policy
     */
    public static void setKeyGenerationPolicyOnDevice(int keyGenerationPolicyOnDevice) {
        BayunApplication.tinyDB.putInt(Constants.SHARED_PREFERENCES_KEY_GENERATION_POLICY_ON_DEVICE,
                keyGenerationPolicyOnDevice);
    }

    /**
     * Gets the group id of the currently viewed group
     *
     * @return group id
     */
    public static String getGroupId() {
        return BayunApplication.tinyDB.getString(Constants.SHARED_PREFERENCES_GROUP_ID_BEING_VIEWED);
        //return groupId;
    }

    /**
     * Set the group id
     *
     * @param groupId group id to be set
     */
    public static void setGroupId(String groupId) {
        BayunApplication.tinyDB.putString(Constants.SHARED_PREFERENCES_GROUP_ID_BEING_VIEWED, groupId);
    }

    /**
     * Sets a listener used to receive notification when state or progress
     * changes for downloading a file.
     * <p>
     * Note that callbacks of the listener will be invoked on the main thread.
     * </p>
     *
     * @param listener A TransferListener used to receive notification.
     * @param transferObserver the pbserver to which listener is to be attached.
     */
    // Helper methods to post callbacks to UI thread
    private void postSuccessCallback(Context context, Handler.Callback callback) {
        Handler handler = new Handler(context.getMainLooper());
        handler.post(new Runnable() {
            @Override
            public void run() {
                Message msg = new Message();
                callback.handleMessage(msg);
            }
        });
    }

    private void postFailureCallback(Context context, Handler.Callback callback, String error) {
        Handler handler = new Handler(context.getMainLooper());
        handler.post(new Runnable() {
            @Override
            public void run() {
                Message msg = new Message();
                Bundle bundle = new Bundle();
                bundle.putString(Constants.ERROR, error);
                msg.setData(bundle);
                callback.handleMessage(msg);
            }
        });
    }

    private void setDownloadTransferListener(final TransferListener listener,
                                             final TransferObserver transferObserver) {
        if (transferObserver != null) {
            transferObserver.setTransferListener(new TransferListener() {
                @Override
                public void onStateChanged(int id, TransferState state) {
                    if (state.equals(TransferState.COMPLETED)) {
                        // Use new BayunSDK API
                        BayunSDK.Companion.getInstance().unlockFile(
                                transferObserver.getAbsoluteFilePath(),
                                unlockedFilePath -> {
                                    listener.onStateChanged(id, state);
                                    return Unit.INSTANCE;
                                },
                                error -> {
                                    listener.onError(id, new Exception(error));
                                    return Unit.INSTANCE;
                                }
                        );
                    } else {
                        listener.onStateChanged(id, state);
                    }
                }

                @Override
                public void onProgressChanged(int id, long bytesCurrent, long bytesTotal) {
                    listener.onProgressChanged(id, bytesCurrent, bytesTotal);

                }

                @Override
                public void onError(int id, Exception ex) {
                    listener.onError(id, ex);
                }
            });
        }
    }

    /**
     * Sets a listener used to receive notification when state or progress
     * changes for uploading a file.
     * <p>
     * Note that callbacks of the listener will be invoked on the main thread.
     * </p>
     *
     * @param listener A TransferListener used to receive notification.
     * @param transferObserver the pbserver to which listener is to be attached.
     */
    private void setUploadTransferListener(final TransferListener listener,
                                           final TransferObserver transferObserver) {
        if (transferObserver != null) {
            transferObserver.setTransferListener(new TransferListener() {
                @Override
                public void onStateChanged(int id, TransferState state) {
                    listener.onStateChanged(id, state);
                }

                @Override
                public void onProgressChanged(int id, long bytesCurrent, long bytesTotal) {
                    listener.onProgressChanged(id, bytesCurrent, bytesTotal);

                }

                @Override
                public void onError(int id, Exception ex) {
                    listener.onError(id, ex);
                }
            });
        }
    }

}