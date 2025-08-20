# Uploadcare

Upload, store, transform, and deliver images at scale with features including pre-built filters and various upload options (devices, URLs, social networks, and different cloud storage services).

See this demo live at [ckeditor.com](https://ckeditor.com/ckeditor-5/demo/image-optimizer/) or read more about this feature in the [CKEditor 5 documentation](https://ckeditor.com/docs/ckeditor5/latest/features/file-management/uploadcare.html).

## Getting Started

1. Clone this repository:

    ```shell
    git clone https://github.com/Simply007/ckeditor-image-optimizer-demo
    cd ckeditor-image-optimizer-demo
    ```

1. Install the dependencies:

    ```shell
    npm install
    ```

1. Copy the environment template and configure your API keys:

    ```shell
    cp .env.template .env
    ```

    Edit the `.env` file and update the values for `VITE_CKEDITOR_LICENSE_KEY`, `VITE_WEB_SPELL_CHECKER_LICENSE_KEY`, and `VITE_UPLOADCARE_PUBKEY` variables. Without these keys, the Uploadcare, spell checker, and other premium features will not be enabled.

1. Start the demo:

    ```shell
    npm run dev
    ```
