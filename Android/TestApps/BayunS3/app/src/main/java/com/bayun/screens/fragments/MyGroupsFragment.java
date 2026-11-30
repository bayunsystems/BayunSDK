package com.bayun.screens.fragments;

import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import androidx.recyclerview.widget.DefaultItemAnimator;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import android.util.Log;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.RelativeLayout;
import android.widget.Toast;

import com.bayun.S3wrapper.SecureTransferUtility;
import com.bayun.app.BayunApplication;
import com.bayun.aws.model.GroupInfo;
import com.bayun.screens.activity.ViewGroupActivity;
import com.bayun.screens.adapter.GroupsAdapter;
import com.bayun.screens.helper.DividerItemDecoration;
import com.bayun.util.Constants;
import com.bayun.util.RecyclerItemClickListener;
import com.bayun.util.Utility;
import com.bayun.R;
import com.bayun.stubs.Group;
import com.bayunsystems.bayunsdk.BayunGroupInfo;
import com.bayunsystems.bayunsdk.BayunSDK;

import java.util.ArrayList;

/**
 * Fragment to show joined groups for the user.
 *
 * Created by Akriti on 8/18/2017.
 */

public class MyGroupsFragment extends BaseFragment {

    private View view;
    private ArrayList<GroupInfo> myGroups;
    private RecyclerView recyclerView;
    private ArrayList<Group> myGroupsArray;
    private RelativeLayout progressBar;

    private Handler.Callback getMyGroupsSuccessCallback = message -> {
        myGroupsArray = (ArrayList<Group>) message.getData().getSerializable(Constants.MY_GROUPS_ARRAY);

        if(getActivity()!=null){
            getActivity().runOnUiThread(() -> Utility.hideLoadingOverlay(progressBar));

        }

        myGroups = new ArrayList<>();
        for (Group groupMap: myGroupsArray) {
            GroupInfo groupInfo = new GroupInfo();
            groupInfo.setGroupKey(groupMap.groupKey);
            groupInfo.setId(groupMap.groupId);
            groupInfo.setName(groupMap.groupName);
            groupInfo.setType(groupMap.groupType);
            groupInfo.setCreatorCompanyName(groupMap.creatorCompanyName);
            groupInfo.setCreatorCompanyEmployeeId(groupMap.creatorCompanyEmployeeId);

            myGroups.add(groupInfo);
        }
        new Handler(Looper.getMainLooper()).post((new Runnable() {
            @Override
            public void run() {
                if (myGroups == null || myGroups.size() == 0) {
                    setUpEmptyView();
                }
                else {
                    setUpListView();
                    GroupsAdapter groupsAdapter = new GroupsAdapter(myGroups);
                    RecyclerView.LayoutManager mLayoutManager = new LinearLayoutManager(getActivity());
                    recyclerView.setLayoutManager(mLayoutManager);
                    recyclerView.setItemAnimator(new DefaultItemAnimator());
                    if(getActivity()!=null){
                        recyclerView.addItemDecoration(new DividerItemDecoration(getActivity()));
                    }
                    groupsAdapter.notifyDataSetChanged();
                    recyclerView.setAdapter(groupsAdapter);
                }
            }
        }));

        return false;
    };

    private Handler.Callback deleteGroupSuccessCallback = message -> {
        getActivity().runOnUiThread(() -> {
            updateRecyclerView();
            Utility.displayToast("Group Deleted Successfully.", Toast.LENGTH_LONG);
        });
        return false;
    };

    public MyGroupsFragment() {
        // Required empty public constructor
    }

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
    }

    @Override
    public View onCreateView(LayoutInflater inflater, ViewGroup container,
                             Bundle savedInstanceState) {
        // Inflate the layout for this fragment
        view =  inflater.inflate(R.layout.fragment_tab_layout, container, false);
        progressBar = (RelativeLayout) view.findViewById(R.id.progressBar);
        recyclerView = (RecyclerView) view.findViewById(R.id.fragment_tab_layout_recycler_view);
        recyclerView.addOnItemTouchListener(new RecyclerItemClickListener(getActivity(), recyclerView,
                new RecyclerItemClickListener.ClickListener() {
                    @Override
                    public void onItemClick(View view, int position) {
                        String groupId = myGroups.get(position).getId();
                        SecureTransferUtility.setGroupId(groupId);
                        BayunApplication.tinyDB.putInt(Constants.SHARED_PREFERENCES_OLD_ENCRYPTION_POLICY_ON_DEVICE,
                                SecureTransferUtility.getEncryptionPolicyOnDevice());
                        SecureTransferUtility.setEncryptionPolicyOnDevice(SecureTransferUtility.ENCRYPTION_POLICY_GROUP);

                        Intent intent = new Intent(getActivity(), ViewGroupActivity.class);
                        String groupName = myGroups.get(position).getName();
                        intent.putExtra(Constants.SHARED_PREFERENCES_GROUP_NAME, groupName);
                        startActivity(intent);
                    }

                    @Override
                    public void onLongItemClick(View view, int position) {
                        if (Utility.isNetworkAvailable()) {
                            // Check if session exists (equivalent to isEmployeeActive)
                            String sessionId = BayunSDK.Companion.getInstance().getSessionId();
                            if (sessionId != null && !sessionId.isEmpty())
                                deleteListItemDialog(position);
                            else {
                                Utility.displayToast(Constants.ERROR_USER_INACTIVE, Toast.LENGTH_LONG);
                            }
                        } else {
                            Utility.messageAlertForCertainDuration(getActivity(), Constants.ERROR_INTERNET_OFFLINE);
                        }
                    }
                }));
        updateRecyclerView();
        return view;
    }

    public void updateRecyclerView() {
        getMyGroups();
    }

    /**
     * get joined groups through BayunCore
     */
    public void getMyGroups() {
        Utility.showLoadingOverlay(progressBar);
        BayunSDK.Companion.getInstance().getMyGroups(
                groups -> {
                    if (getActivity() != null) {
                        getActivity().runOnUiThread(() -> {
                            Utility.hideLoadingOverlay(progressBar);
                            populateMyGroups(groups);
                        });
                    }
                    return kotlin.Unit.INSTANCE;
                },
                error -> {
                    if (getActivity() != null) {
                        getActivity().runOnUiThread(() -> {
                            Utility.hideLoadingOverlay(progressBar);
                            setUpEmptyView();
                            Log.e("MyGroupsFragment", "getMyGroups failed: " + error);
                            if (isSessionError(error)) {
                                Utility.displayToast(error, Toast.LENGTH_LONG);
                            }
                        });
                    }
                    return kotlin.Unit.INSTANCE;
                }
        );
    }

    private void populateMyGroups(java.util.List<BayunGroupInfo> groups) {
        myGroups = new ArrayList<>();
        for (BayunGroupInfo groupInfo : groups) {
            GroupInfo info = new GroupInfo();
            info.setId(groupInfo.getGroupId());
            info.setName(groupInfo.getGroupName());
            info.setType(groupInfo.getGroupType());
            myGroups.add(info);
        }
        if (myGroups.isEmpty()) {
            setUpEmptyView();
        } else {
            setUpListView();
            GroupsAdapter groupsAdapter = new GroupsAdapter(myGroups);
            RecyclerView.LayoutManager mLayoutManager = new LinearLayoutManager(getActivity());
            recyclerView.setLayoutManager(mLayoutManager);
            recyclerView.setItemAnimator(new DefaultItemAnimator());
            if (getActivity() != null) {
                recyclerView.addItemDecoration(new DividerItemDecoration(getActivity()));
            }
            groupsAdapter.notifyDataSetChanged();
            recyclerView.setAdapter(groupsAdapter);
        }
    }

    /** True when the user should re-authenticate (toast-worthy on list screens). */
    static boolean isSessionError(String error) {
        if (error == null) {
            return false;
        }
        String lower = error.toLowerCase();
        return lower.contains("session expired")
                || lower.contains("sign in again")
                || lower.contains("no active session");
    }

    /**
     * sets empty view
     */
    private void setUpEmptyView() {
        if(getActivity()!= null){
            getActivity().runOnUiThread(() -> {
                view.findViewById(R.id.fragment_tab_layout_empty_view).setVisibility(View.VISIBLE);
                view.findViewById(R.id.fragment_tab_layout_recycler_view).setVisibility(View.GONE);
            });
        }

    }

    /**
     * Sets adapter data in recycler view.
     */
    private void setUpListView() {
        if(getActivity() != null)
        getActivity().runOnUiThread(() -> {
            view.findViewById(R.id.fragment_tab_layout_empty_view).setVisibility(View.GONE);
            view.findViewById(R.id.fragment_tab_layout_recycler_view).setVisibility(View.VISIBLE);
        });
    }

    /*@Override
    public void onItemClick(View childView, int position) {
        String groupId = myGroups.get(position).getId();
        SecureTransferUtility.setGroupId(groupId);
        BayunApplication.tinyDB.putInt(Constants.SHARED_PREFERENCES_OLD_ENCRYPTION_POLICY_ON_DEVICE,
                SecureTransferUtility.getEncryptionPolicyOnDevice());
        SecureTransferUtility.setEncryptionPolicyOnDevice(SecureTransferUtility.ENCRYPTION_POLICY_GROUP);

        Intent intent = new Intent(getActivity(), ViewGroupActivity.class);
        String groupName = myGroups.get(position).getName();
        intent.putExtra(Constants.SHARED_PREFERENCES_GROUP_NAME, groupName);
        startActivity(intent);
    }

    @Override
    public void onItemLongPress(View childView, int position) {
        if (Utility.isNetworkAvailable()) {
            // Check if session exists (equivalent to isEmployeeActive)
            String sessionId = BayunSDK.Companion.getInstance().getSessionId();
            if (sessionId != null && !sessionId.isEmpty())
                deleteListItemDialog(position);
            else {
                Utility.displayToast(Constants.ERROR_USER_INACTIVE, Toast.LENGTH_LONG);
            }
        } else {
            Utility.messageAlertForCertainDuration(getActivity(), Constants.ERROR_INTERNET_OFFLINE);
        }
    }*/

    /**
     * Delete file from S3 Bucket.
     *
     * @param position file index.
     */
    public void deleteListItemDialog(final int position) {
        String message = "Are you sure you want to delete the Group?";
        Utility.decisionAlert(getActivity(), "Delete Group?",
                message, getString(R.string.yes), getString(R.string.no),
                (dialog, which) -> {
                    getActivity().runOnUiThread(() -> Utility.showLoadingOverlay(progressBar));
                    String groupId = myGroups.get(position).getId();
                    BayunSDK.Companion.getInstance().deleteGroup(
                            groupId,
                            () -> {
                                if (getActivity() != null) {
                                    getActivity().runOnUiThread(() -> {
                                        Utility.hideLoadingOverlay(progressBar);
                                        updateRecyclerView();
                                        Utility.displayToast("Group Deleted Successfully.", Toast.LENGTH_LONG);
                                    });
                                }
                                return kotlin.Unit.INSTANCE;
                            },
                            error -> {
                                if (getActivity() != null) {
                                    getActivity().runOnUiThread(() -> {
                                        Utility.hideLoadingOverlay(progressBar);
                                        Utility.displayToast(error, Toast.LENGTH_LONG);
                                    });
                                }
                                return kotlin.Unit.INSTANCE;
                            }
                    );
                    dialog.cancel();
                }, (dialog, which) -> dialog.cancel());
    }
}