package com.bayun.screens.activity;

import android.content.pm.ActivityInfo;
import android.os.Bundle;

import androidx.appcompat.app.AppCompatActivity;

/**
 * Abstract Activity to be extended by all activities to have portrait mode across app.
 * Extends AppCompatActivity so BiometricPrompt (Keep me signed in) can run on login.
 */
public abstract class AbstractActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
    }
}
