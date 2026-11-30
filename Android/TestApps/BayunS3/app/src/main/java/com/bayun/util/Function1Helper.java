package com.bayun.util;

import java.util.ArrayList;

import com.bayunsystems.bayunsdk.SecurityQuestionAnswer;

import kotlin.Unit;
import kotlin.jvm.functions.Function0;
import kotlin.jvm.functions.Function1;

/**
 * Helper class to properly implement Function1 from Java lambdas.
 * Java lambdas don't actually implement Function1 when cast, so we need this wrapper.
 * Using a named static inner class instead of anonymous inner class for better JNI compatibility.
 */
public class Function1Helper {
    /**
     * Creates a Function1 instance from a Java functional interface.
     * This properly implements Function1 so the native code can find the invoke method.
     */
    public static Function1<String, Unit> fromStringConsumer(StringConsumer consumer) {
        return new StringFunction1(consumer);
    }

    /**
     * Kotlin {@code Function1<ArrayList<String>, Unit>} for JNI callbacks (e.g. security question prompts).
     */
    public static Function1<ArrayList<String>, Unit> fromStringListConsumer(StringListConsumer consumer) {
        return new StringListFunction1(consumer);
    }

    public static Function1<ArrayList<SecurityQuestionAnswer>, Unit> fromSecurityQuestionListConsumer(
            SecurityQuestionListConsumer consumer) {
        return new SecurityQuestionListFunction1(consumer);
    }

    public static Function0<Unit> fromRunnable(Runnable runnable) {
        return new RunnableFunction0(runnable);
    }

    /**
     * Functional interface for String consumers (equivalent to Consumer<String>)
     */
    @FunctionalInterface
    public interface StringConsumer {
        void accept(String s);
    }

    @FunctionalInterface
    public interface StringListConsumer {
        void accept(ArrayList<String> list);
    }

    @FunctionalInterface
    public interface SecurityQuestionListConsumer {
        void accept(ArrayList<SecurityQuestionAnswer> list);
    }

    /**
     * Named static inner class that implements Function1.
     * This ensures the invoke method is properly accessible to JNI.
     * Made public to ensure JNI can access the invoke method.
     */
    public static class StringFunction1 implements Function1<String, Unit> {
        private final StringConsumer consumer;

        public StringFunction1(StringConsumer consumer) {
            this.consumer = consumer;
        }

        @Override
        public Unit invoke(String s) {
            consumer.accept(s);
            return Unit.INSTANCE;
        }
    }

    public static class StringListFunction1 implements Function1<ArrayList<String>, Unit> {
        private final StringListConsumer consumer;

        public StringListFunction1(StringListConsumer consumer) {
            this.consumer = consumer;
        }

        @Override
        public Unit invoke(ArrayList<String> strings) {
            consumer.accept(strings);
            return Unit.INSTANCE;
        }
    }

    public static class SecurityQuestionListFunction1 implements Function1<ArrayList<SecurityQuestionAnswer>, Unit> {
        private final SecurityQuestionListConsumer consumer;

        public SecurityQuestionListFunction1(SecurityQuestionListConsumer consumer) {
            this.consumer = consumer;
        }

        @Override
        public Unit invoke(ArrayList<SecurityQuestionAnswer> list) {
            consumer.accept(list);
            return Unit.INSTANCE;
        }
    }

    public static class RunnableFunction0 implements Function0<Unit> {
        private final Runnable runnable;

        public RunnableFunction0(Runnable runnable) {
            this.runnable = runnable;
        }

        @Override
        public Unit invoke() {
            runnable.run();
            return Unit.INSTANCE;
        }
    }
}

